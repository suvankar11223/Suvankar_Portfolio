"use client";

import { useEffect, useRef, useState } from "react";

// Simplified analytic loss surface: L(x, y) = 0.45 * x^2 + 1.35 * y^2
function grad(x: number, y: number): [number, number] {
  return [0.9 * x, 2.7 * y];
}

export function LabGradientDescent({ dark = false }: { dark?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [lr, setLr] = useState(0.28);
  const [start, setStart] = useState<[number, number]>([-1.7, 1.3]);
  const [stepCount, setStepCount] = useState(14);

  const fg = dark ? "#F5F4EF" : "#181A18";
  const muted = dark ? "#A9AEA7" : "#5A5F59";
  const grid = dark ? "#2E312D" : "#DADCD5";
  const surface = dark ? "#1E201D" : "#FFFFFF";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const toPx = (x: number, y: number): [number, number] => [
      w / 2 + (x / 2.2) * (w / 2),
      h / 2 - (y / 1.6) * (h / 2),
    ];

    // Draw analytic contour ellipses
    ctx.strokeStyle = dark ? "rgba(245,244,239,0.16)" : "rgba(24,26,24,0.14)";
    ctx.lineWidth = 1;
    for (const level of [0.15, 0.4, 0.8, 1.4, 2.2, 3.2]) {
      const rx = Math.sqrt(level / 0.45) * (w / 4.4);
      const ry = Math.sqrt(level / 1.35) * (h / 3.2);
      ctx.beginPath();
      ctx.ellipse(w / 2, h / 2, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Center optimum marker
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 3, 0, Math.PI * 2);
    ctx.fill();

    // Compute gradient descent trajectory
    const pts: [number, number][] = [start];
    let [cx, cy] = start;
    for (let i = 0; i < stepCount; i++) {
      const [gx, gy] = grad(cx, cy);
      cx -= lr * gx;
      cy -= lr * gy;
      pts.push([cx, cy]);
      if (Math.abs(cx) > 10 || Math.abs(cy) > 10) break;
    }

    ctx.strokeStyle = "#D64B29";
    ctx.lineWidth = 1.75;
    ctx.beginPath();
    pts.forEach(([x, y], idx) => {
      const [px, py] = toPx(x, y);
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();

    pts.forEach(([x, y], idx) => {
      const [px, py] = toPx(x, y);
      ctx.fillStyle = idx === 0 ? fg : "#D64B29";
      ctx.beginPath();
      ctx.arc(px, py, idx === 0 ? 4.5 : 3, 0, Math.PI * 2);
      ctx.fill();
    });
  }, [lr, start, stepCount, dark, fg]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = 1 - ((e.clientY - rect.top) / rect.height) * 2;
    setStart([Number((nx * 2.2).toFixed(2)), Number((ny * 1.6).toFixed(2))]);
  };

  const regime = lr > 0.74 ? "Diverging / oscillating" : lr < 0.12 ? "Slow convergence" : "Converging";

  return (
    <div className="border p-5 sm:p-6" style={{ borderColor: grid, backgroundColor: surface }}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: muted }}>
            EXPERIMENT 002 / GRADIENT DESCENT
          </p>
          <h3 className="font-display mt-1 text-xl font-semibold" style={{ color: fg }}>
            2D Contour Optimization
          </h3>
        </div>
        <span
          className="font-mono text-xs"
          style={{ color: dark ? "#F07252" : "#A93317" }}
        >
          {regime}
        </span>
      </div>

      <canvas
        ref={canvasRef}
        width={560}
        height={240}
        onClick={handleCanvasClick}
        aria-label="2D gradient descent contour surface. Click anywhere to set the starting point."
        className="mt-4 h-auto w-full cursor-crosshair border"
        style={{ borderColor: grid }}
      />

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
        <div className="flex flex-1 items-center gap-3 min-w-[200px]">
          <label htmlFor="gd-lr" style={{ color: muted }}>
            η = {lr.toFixed(2)}
          </label>
          <input
            id="gd-lr"
            type="range"
            min="0.05"
            max="0.95"
            step="0.03"
            value={lr}
            onChange={(e) => setLr(parseFloat(e.target.value))}
            className="w-full accent-[#D64B29]"
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStart([-1.7, 1.3])}
            className="min-h-[36px] cursor-pointer border px-2.5 font-mono text-[11px]"
            style={{ borderColor: grid, color: fg }}
          >
            Reset start
          </button>
          <button
            type="button"
            onClick={() => setStepCount((s) => (s >= 20 ? 6 : s + 4))}
            className="min-h-[36px] cursor-pointer border px-2.5 font-mono text-[11px]"
            style={{ borderColor: grid, color: fg }}
          >
            Steps: {stepCount}
          </button>
        </div>
      </div>

      <p className="mt-3 font-mono text-[11px]" style={{ color: muted }}>
        Simplified analytic surface L(x,y) = 0.45x² + 1.35y² · Click canvas to place start point.
      </p>
    </div>
  );
}
