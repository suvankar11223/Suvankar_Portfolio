"use client";

import { useEffect, useState } from "react";

export function LabSignalPropagation({ dark = false }: { dark?: boolean }) {
  const [hiddenLayers, setHiddenLayers] = useState(2);
  const [activeLayer, setActiveLayer] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const totalLayers = hiddenLayers + 2; // input + hidden + output

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const id = setInterval(() => {
      setActiveLayer((prev) => (prev + 1) % totalLayers);
    }, 850);
    return () => clearInterval(id);
  }, [reducedMotion, totalLayers]);

  const layerCounts = [2, ...Array(hiddenLayers).fill(3), 2];
  const width = 560;
  const height = 240;
  const padX = 56;
  const stepX = (width - padX * 2) / Math.max(1, totalLayers - 1);

  const nodes = layerCounts.map((count, lIdx) => {
    const x = padX + lIdx * stepX;
    const spanY = height - 72;
    return Array.from({ length: count }, (_, nIdx) => {
      const y =
        count === 1
          ? height / 2
          : 36 + (nIdx / (count - 1)) * spanY;
      return { x, y, lIdx, nIdx };
    });
  });

  const fg = dark ? "#F5F4EF" : "#181A18";
  const muted = dark ? "#A9AEA7" : "#5A5F59";
  const grid = dark ? "#2E312D" : "#DADCD5";
  const surface = dark ? "#1E201D" : "#FFFFFF";

  return (
    <div className="border p-5 sm:p-6" style={{ borderColor: grid, backgroundColor: surface }}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: muted }}>
            EXPERIMENT 001 / SIGNAL PROPAGATION
          </p>
          <h3 className="font-display mt-1 text-xl font-semibold" style={{ color: fg }}>
            Layered Feedforward Pulse
          </h3>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span style={{ color: muted }}>Hidden layers:</span>
          {[1, 2, 3, 4].map((count) => (
            <button
              key={count}
              type="button"
              onClick={() => {
                setHiddenLayers(count);
                setActiveLayer(0);
              }}
              aria-pressed={hiddenLayers === count}
              className="min-h-[36px] min-w-[36px] cursor-pointer border px-2 font-mono text-xs transition-colors"
              style={{
                borderColor: hiddenLayers === count ? "#D64B29" : grid,
                backgroundColor: hiddenLayers === count ? "#D64B29" : "transparent",
                color: hiddenLayers === count ? "#FFFFFF" : fg,
              }}
            >
              {count}
            </button>
          ))}
          {reducedMotion ? (
            <button
              type="button"
              onClick={() => setActiveLayer((prev) => (prev + 1) % totalLayers)}
              className="min-h-[36px] cursor-pointer border px-2.5 font-mono text-xs"
              style={{ borderColor: fg, color: fg }}
            >
              Step
            </button>
          ) : null}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        width={width}
        height={height}
        role="img"
        aria-label={`Signal propagation diagram with ${hiddenLayers} hidden layers`}
        className="mt-4 h-auto w-full"
      >
        {/* Edges */}
        {nodes.slice(0, -1).map((layer, lIdx) =>
          layer.map((src, sIdx) =>
            nodes[lIdx + 1].map((dst, dIdx) => {
              const weight = ((sIdx + dIdx + lIdx) % 3) + 1;
              const isPulse = activeLayer === lIdx || activeLayer === lIdx + 1;
              return (
                <line
                  key={`e-${lIdx}-${sIdx}-${dIdx}`}
                  x1={src.x}
                  y1={src.y}
                  x2={dst.x}
                  y2={dst.y}
                  stroke={isPulse ? "#D64B29" : fg}
                  strokeWidth={weight * 0.75}
                  strokeOpacity={isPulse ? 0.85 : 0.2}
                />
              );
            })
          )
        )}

        {/* Nodes */}
        {nodes.map((layer, lIdx) =>
          layer.map((node, nIdx) => {
            const isActive = activeLayer === lIdx;
            return (
              <circle
                key={`n-${lIdx}-${nIdx}`}
                cx={node.x}
                cy={node.y}
                r={isActive ? 9 : 7}
                fill={isActive ? "#D64B29" : surface}
                stroke={isActive ? "#D64B29" : fg}
                strokeWidth="1.5"
              />
            );
          })
        )}
      </svg>

      <p className="mt-3 font-mono text-[11px]" style={{ color: muted }}>
        Illustrative signal flow — not a trained network.
      </p>
    </div>
  );
}
