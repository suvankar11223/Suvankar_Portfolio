import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Fog,
  Group,
  LineBasicMaterial,
  LineSegments,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  WebGLRenderer,
} from "three";
import { buildStrandWeave, updateStrandWeave } from "./core-geometry";

export interface CoreOptions {
  isMobile: boolean;
  reducedMotion: boolean;
  onReady?: (info: { nodes: number; edges: number }) => void;
  onContextLost?: () => void;
}

export interface CoreController {
  dispose: () => void;
}

export function mountCore(canvas: HTMLCanvasElement, opts: CoreOptions): CoreController {
  const { isMobile, reducedMotion, onReady, onContextLost } = opts;

  // Always-on autonomous animation: gentler, slower profile when OS prefers reduced motion
  const loopSeconds = reducedMotion ? 26.0 : 12.0;
  const motionScale = reducedMotion ? 0.42 : 1.0;
  const walkerSpeed = reducedMotion ? 0.1 : 0.22;
  const swayScale = reducedMotion ? 0.35 : 1.0;

  const scene = new Scene();
  scene.fog = new Fog(new Color("#F5F4EF"), 3.4, 6.6);

  const width = canvas.clientWidth || 460;
  const height = canvas.clientHeight || 460;
  const camera = new PerspectiveCamera(35, width / height, 0.1, 20);
  camera.position.set(0, 0, 4.55);

  const renderer = new WebGLRenderer({
    canvas,
    antialias: !isMobile,
    alpha: true,
    powerPreference: "low-power",
  });
  let currentDpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
  renderer.setPixelRatio(currentDpr);
  renderer.setSize(width, height, false);

  const group = new Group();
  // Steady editorial viewing tilt so woven strand flow dominates over object rotation
  const basePitch = 0.72;
  group.rotation.set(basePitch, 0.18, 0.04);
  scene.add(group);

  // Two counter-wound strand families with zero-copy BufferAttribute references
  const weave = buildStrandWeave(isMobile);

  const posAttrA = new BufferAttribute(weave.familyAPositions, 3);
  const posAttrB = new BufferAttribute(weave.familyBPositions, 3);

  const geoA = new BufferGeometry();
  geoA.setAttribute("position", posAttrA);
  geoA.setIndex(new BufferAttribute(weave.familyAEdges, 1));

  const geoB = new BufferGeometry();
  geoB.setAttribute("position", posAttrB);
  geoB.setIndex(new BufferAttribute(weave.familyBEdges, 1));

  // Depth-separated visual hierarchy: Family A darker ink, Family B lighter graphite
  const baseOpA = 0.56;
  const baseOpB = 0.34;
  const matA = new LineBasicMaterial({
    color: new Color("#181A18"),
    transparent: true,
    opacity: baseOpA,
  });
  const matB = new LineBasicMaterial({
    color: new Color("#4F544E"),
    transparent: true,
    opacity: baseOpB,
  });

  const linesA = new LineSegments(geoA, matA);
  const linesB = new LineSegments(geoB, matB);
  group.add(linesB);
  group.add(linesA);

  // Vermilion travelling locator node + halo riding smoothly along Strand 0 of Family A
  const walkerPos = new Float32Array(3);
  const walkerAttr = new BufferAttribute(walkerPos, 3);
  const walkerGeo = new BufferGeometry();
  walkerGeo.setAttribute("position", walkerAttr);

  const walkerCoreMat = new PointsMaterial({
    color: new Color("#D64B29"),
    size: isMobile ? 0.11 : 0.095,
    sizeAttenuation: true,
    fog: false,
  });
  const walkerHaloMat = new PointsMaterial({
    color: new Color("#D64B29"),
    size: isMobile ? 0.24 : 0.21,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.28,
    fog: false,
  });

  group.add(new Points(walkerGeo, walkerHaloMat));
  group.add(new Points(walkerGeo, walkerCoreMat));

  const syncWalker = (elapsedSec: number) => {
    const samples = weave.samplesPerStrand;
    const f = ((elapsedSec * walkerSpeed) % 1) * samples;
    const k0 = Math.floor(f) % samples;
    const k1 = (k0 + 1) % samples;
    const frac = f - Math.floor(f);
    const p = weave.familyAPositions;
    walkerPos[0] = p[k0 * 3] + (p[k1 * 3] - p[k0 * 3]) * frac;
    walkerPos[1] = p[k0 * 3 + 1] + (p[k1 * 3 + 1] - p[k0 * 3 + 1]) * frac;
    walkerPos[2] = p[k0 * 3 + 2] + (p[k1 * 3 + 2] - p[k0 * 3 + 2]) * frac;
    walkerAttr.needsUpdate = true;
  };
  syncWalker(0);

  onReady?.({ nodes: weave.totalNodes, edges: weave.totalEdges });

  let pointerYaw = 0;
  let pointerPitch = 0;
  let hovered = false;
  let scrollPitch = 0;
  let isVisible = true;
  let disposed = false;
  let rafId = 0;
  let loopRunning = false;
  let lastFrame = 0;
  let animOriginMs: number | null = null;
  let pausedAtMs: number | null = null;
  let pausedTotalMs = 0;

  let adaptiveChecked = false;
  let frameSampleCount = 0;
  let slowFrameCount = 0;

  const stopLoop = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (pausedAtMs === null) pausedAtMs = performance.now();
    loopRunning = false;
  };

  const startLoop = () => {
    if (loopRunning || disposed || document.hidden || !isVisible) return;
    if (pausedAtMs !== null) {
      pausedTotalMs += performance.now() - pausedAtMs;
      pausedAtMs = null;
    }
    loopRunning = true;
    lastFrame = 0;
    rafId = requestAnimationFrame(tick);
  };

  const onPointerMove = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerYaw = nx * 0.25;
    pointerPitch = ny * 0.16;
  };

  const onPointerEnter = () => {
    hovered = true;
  };

  const onPointerLeave = () => {
    hovered = false;
    pointerYaw = 0;
    pointerPitch = 0;
  };

  const onScroll = () => {
    const p = Math.min(1, Math.max(0, window.scrollY / Math.max(1, window.innerHeight)));
    scrollPitch = p * 0.35;
  };

  const onResize = () => {
    const w = canvas.clientWidth || 460;
    const h = canvas.clientHeight || 460;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    if (reducedMotion) renderer.render(scene, camera);
  };

  const handleContextLost = (e: Event) => {
    e.preventDefault();
    disposed = true;
    stopLoop();
    onContextLost?.();
  };

  const observer = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (isVisible) startLoop();
      else stopLoop();
    },
    { threshold: 0.05 }
  );
  observer.observe(canvas);

  const onVisibility = () => {
    if (document.hidden) stopLoop();
    else startLoop();
  };

  if (!isMobile) {
    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerenter", onPointerEnter, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave, { passive: true });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize);
  document.addEventListener("visibilitychange", onVisibility);
  canvas.addEventListener("webglcontextlost", handleContextLost);

  const tick = (now: number) => {
    if (disposed || document.hidden || !isVisible) {
      loopRunning = false;
      rafId = 0;
      return;
    }

    const interval = isMobile ? 33 : 16;
    if (now - lastFrame >= interval) {
      const frameStart = performance.now();
      lastFrame = now;

      if (animOriginMs === null) animOriginMs = now;
      const elapsedSec = Math.max(0, (now - animOriginMs - pausedTotalMs) / 1000);
      const phase = ((elapsedSec % loopSeconds) / loopSeconds) * Math.PI * 2;

      updateStrandWeave(weave, phase, motionScale);
      posAttrA.needsUpdate = true;
      posAttrB.needsUpdate = true;
      syncWalker(elapsedSec);

      // Very gentle ambient sway so continuous strand weaving is the clear hero motion
      const swayYaw = 0.18 + Math.sin(elapsedSec * 0.25) * 0.09 * swayScale;
      const swayPitch = basePitch + Math.sin(elapsedSec * 0.2) * 0.06 * swayScale;
      const swayRoll = 0.04 + Math.cos(elapsedSec * 0.18) * 0.03 * swayScale;

      matA.opacity += ((hovered ? baseOpA + 0.16 : baseOpA) - matA.opacity) * 0.12;
      matB.opacity += ((hovered ? baseOpB + 0.12 : baseOpB) - matB.opacity) * 0.12;
      const targetScale = hovered ? 1.04 : 1.0;
      group.scale.setScalar(group.scale.x + (targetScale - group.scale.x) * 0.1);

      group.rotation.x += (swayPitch + pointerPitch + scrollPitch - group.rotation.x) * 0.08;
      group.rotation.y += (swayYaw + pointerYaw - group.rotation.y) * 0.08;
      group.rotation.z += (swayRoll - group.rotation.z) * 0.08;

      renderer.render(scene, camera);

      if (!adaptiveChecked && currentDpr > 1) {
        frameSampleCount++;
        if (performance.now() - frameStart > 28) slowFrameCount++;
        if (frameSampleCount >= 60) {
          adaptiveChecked = true;
          if (slowFrameCount > 30) {
            currentDpr = 1;
            renderer.setPixelRatio(1);
          }
        }
      }
    }

    rafId = requestAnimationFrame(tick);
  };

  // Always start autonomous animation automatically (gentler profile if reducedMotion)
  startLoop();

  return {
    dispose: () => {
      disposed = true;
      stopLoop();
      observer.disconnect();
      if (!isMobile) {
        canvas.removeEventListener("pointermove", onPointerMove);
        canvas.removeEventListener("pointerenter", onPointerEnter);
        canvas.removeEventListener("pointerleave", onPointerLeave);
      }
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      geoA.dispose();
      geoB.dispose();
      walkerGeo.dispose();
      matA.dispose();
      matB.dispose();
      walkerCoreMat.dispose();
      walkerHaloMat.dispose();
      renderer.dispose();
    },
  };
}
