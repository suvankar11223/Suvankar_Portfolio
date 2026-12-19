"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { TechLayer } from "@/content/profile";

export function TechLayerExplorer({ layers }: { layers: TechLayer[] }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 52, rz: -24 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMq);

    setIsTouch(window.matchMedia("(pointer: coarse)").matches);
    const onResize = () => setIsMobile(window.innerWidth < 768);
    onResize();
    window.addEventListener("resize", onResize);

    return () => {
      mq.removeEventListener("change", onMq);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || isTouch) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({
      rx: 52 - ny * 5,
      rz: -24 + nx * 8,
    });
  };

  const handlePointerLeave = () => {
    setHovered(false);
    setTilt({ rx: 52, rz: -24 });
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let next = idx;
    if (e.key === "ArrowUp" || e.key === "ArrowRight") {
      e.preventDefault();
      next = (idx + 1) % layers.length;
    } else if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
      e.preventDefault();
      next = (idx - 1 + layers.length) % layers.length;
    } else {
      return;
    }
    setSelectedIdx(next);
    tabRefs.current[next]?.focus();
  };

  const activeLayer = layers[selectedIdx] ?? layers[0];
  const gapPx = isMobile ? 42 : hovered && !isTouch ? 84 : 56;

  return (
    <section
      aria-labelledby="expertise-heading"
      className="border-t border-[#2E312D] bg-[var(--carbon)] py-20 text-[var(--paper)] md:py-32"
    >
      <div className="container-editorial">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#A9AEA7]">
          04 — Technical Expertise
        </p>
        <h2
          id="expertise-heading"
          className="section-h2 font-display mt-3 text-[var(--paper)]"
        >
          Four layers, one system.
        </h2>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12">
          {/* CSS 3D Isometric Slab Stack */}
          <div
            onPointerEnter={() => !isTouch && setHovered(true)}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="flex min-h-[340px] items-center justify-center overflow-hidden sm:min-h-[420px] lg:col-span-6"
            style={{ perspective: "1100px" }}
          >
            <div
              role="tablist"
              aria-label="Architecture stack layers"
              aria-orientation="vertical"
              className="relative h-56 w-64 sm:h-64 sm:w-80"
              style={{
                transformStyle: "preserve-3d",
                transform: reducedMotion
                  ? "rotateX(52deg) rotateZ(-24deg)"
                  : `rotateX(${tilt.rx}deg) rotateZ(${tilt.rz}deg)`,
                transition: reducedMotion ? "none" : "transform 240ms cubic-bezier(.2,0,0,1)",
              }}
            >
              {layers.map((layer, idx) => {
                const isSelected = idx === selectedIdx;
                // L1 bottom (idx 0) -> L4 top (idx 3)
                const zOffset = (idx - 1.5) * gapPx;
                return (
                  <button
                    key={layer.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={`layer-tab-${layer.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`layer-panel-${layer.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setSelectedIdx(idx)}
                    onFocus={() => setSelectedIdx(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className="absolute inset-0 flex cursor-pointer flex-col justify-end border p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--vermilion)]"
                    style={{
                      transform: `translateZ(${zOffset}px)`,
                      transition: reducedMotion
                        ? "none"
                        : "transform 320ms cubic-bezier(.16,1,.3,1), border-color 180ms ease, background-color 180ms ease",
                      borderColor: isSelected ? "#D64B29" : "rgba(245, 244, 239, 0.28)",
                      backgroundColor: isSelected
                        ? "rgba(214, 75, 41, 0.16)"
                        : "rgba(245, 244, 239, 0.06)",
                    }}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-[15px] font-semibold text-[var(--paper)] md:text-[20px]">
                        {layer.title}
                      </span>
                      <span
                        className="font-mono text-xs uppercase tracking-[0.08em]"
                        style={{ color: isSelected ? "#FF8F73" : "#D8DCD6" }}
                      >
                        {layer.code}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live-region Tabpanel */}
          <div className="lg:col-span-6">
            <div
              id={`layer-panel-${activeLayer.id}`}
              role="tabpanel"
              aria-labelledby={`layer-tab-${activeLayer.id}`}
              aria-live="polite"
              className="border border-[#2E312D] bg-[#1E201D] p-6 sm:p-8"
            >
              <div className="flex items-baseline justify-between border-b border-[#2E312D] pb-4">
                <h3 className="font-display text-2xl font-semibold text-[var(--paper)]">
                  {activeLayer.code} · {activeLayer.title}
                </h3>
                <span className="font-mono text-xs text-[#F07252]">
                  {selectedIdx + 1} / {layers.length}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#C8CCC6] sm:text-base">
                {activeLayer.summary}
              </p>

              <ul className="mt-6 divide-y divide-[#2E312D]">
                {activeLayer.items.map((item) => (
                  <li
                    key={item.label}
                    className="flex min-h-[44px] items-center justify-between gap-4 py-2.5"
                  >
                    <span className="text-sm font-medium text-[var(--paper)]">
                      {item.label}
                    </span>
                    {item.projectSlug ? (
                      <Link
                        href={`/work/${item.projectSlug}`}
                        className="font-mono text-xs uppercase tracking-[0.08em] text-[#F07252] underline decoration-[#F07252]/40 underline-offset-4 hover:decoration-[#F07252]"
                      >
                        {item.projectSlug} ↗
                      </Link>
                    ) : (
                      <span className="font-mono text-xs text-[#8D928B]" aria-label="No linked project">
                        —
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
