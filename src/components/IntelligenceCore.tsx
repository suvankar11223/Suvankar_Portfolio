"use client";

import { useEffect, useRef, useState } from "react";
import { IntelligenceCoreSvg } from "./IntelligenceCoreSvg";

interface CoreHandle {
  dispose: () => void;
}

function checkWebGLCapability(): { ok: boolean; isMobile: boolean; reducedMotion: boolean } {
  if (typeof window === "undefined") {
    return { ok: false, isMobile: false, reducedMotion: false };
  }
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = window.innerWidth < 768;

  try {
    const testCanvas = document.createElement("canvas");
    const gl = testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
    return { ok: Boolean(gl), isMobile, reducedMotion };
  } catch {
    return { ok: false, isMobile, reducedMotion };
  }
}

export function IntelligenceCore() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const handleRef = useRef<CoreHandle | null>(null);
  const [live, setLive] = useState(false);
  const [counts, setCounts] = useState<{ nodes: number; edges: number } | null>(null);

  useEffect(() => {
    const cap = checkWebGLCapability();
    if (!cap.ok) return;

    let cancelled = false;
    let timerId: ReturnType<typeof setTimeout> | undefined;

    const start3D = () => {
      if (cancelled || !canvasRef.current) return;
      import("@/three/core")
        .then(({ mountCore }) => {
          if (cancelled || !canvasRef.current) return;
          handleRef.current = mountCore(canvasRef.current, {
            isMobile: cap.isMobile,
            reducedMotion: cap.reducedMotion,
            onReady: (info) => setCounts(info),
            onContextLost: () => {
              setLive(false);
              handleRef.current = null;
            },
          });
          setLive(true);
        })
        .catch(() => {
          setLive(false);
        });
    };

    const scheduleIdle = () => {
      timerId = setTimeout(() => {
        if (cancelled) return;
        if ("requestIdleCallback" in window) {
          window.requestIdleCallback(start3D, { timeout: 1500 });
        } else {
          start3D();
        }
      }, 1200);
    };

    if (document.readyState === "complete") {
      scheduleIdle();
    } else {
      window.addEventListener("load", scheduleIdle, { once: true });
    }

    return () => {
      cancelled = true;
      if (timerId) clearTimeout(timerId);
      window.removeEventListener("load", scheduleIdle);
      handleRef.current?.dispose();
      handleRef.current = null;
    };
  }, []);

  return (
    <div className="w-full max-w-[460px]">
      <figure
        data-live={live ? "true" : "false"}
        className="relative aspect-[5/4] w-full md:aspect-square"
      >
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${
            live ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <IntelligenceCoreSvg />
        </div>

        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full ${
            live ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        />

        <div className="pointer-events-none absolute left-1 top-1 font-mono text-[10px] leading-[1.35] tracking-[0.06em] text-[var(--graphite)]">
          <p className="whitespace-nowrap">FIG. 001 / INTELLIGENCE CORE</p>
          <p className="whitespace-nowrap text-[var(--carbon)]">
            {live && counts
              ? `${counts.nodes} nodes · ${counts.edges} edges`
              : "loading geometry"}
          </p>
        </div>

        <figcaption className="sr-only">
          FIG. 001 Intelligence Core: counter-wound toroidal helical strands weaving continuously over and under each other.
        </figcaption>
      </figure>
    </div>
  );
}
