"use client";

import { useState } from "react";

function sigmoid(z: number): number {
  return 1 / (1 + Math.exp(-z));
}

export function LabNeuralDiagram() {
  const [x1, setX1] = useState(0.65);
  const [x2, setX2] = useState(-0.35);

  // Fixed educational weights (2 -> 3 -> 2)
  const w1 = [
    [1.4, -0.8],
    [-0.9, 1.3],
    [0.7, 0.9],
  ];
  const b1 = [0.1, -0.2, 0.05];
  const h = w1.map((row, i) => sigmoid(row[0] * x1 + row[1] * x2 + b1[i]));

  const w2 = [
    [1.2, -1.1, 0.6],
    [-0.8, 1.4, -0.5],
  ];
  const b2 = [-0.2, 0.1];
  const out = w2.map((row, i) =>
    sigmoid(row[0] * h[0] + row[1] * h[1] + row[2] * h[2] + b2[i])
  );

  const inCoords = [
    { x: 90, y: 110, label: "x₁", val: x1 },
    { x: 90, y: 230, label: "x₂", val: x2 },
  ];
  const hidCoords = [
    { x: 300, y: 70, label: "h₁", val: h[0] },
    { x: 300, y: 170, label: "h₂", val: h[1] },
    { x: 300, y: 270, label: "h₃", val: h[2] },
  ];
  const outCoords = [
    { x: 510, y: 110, label: "ŷ₁", val: out[0] },
    { x: 510, y: 230, label: "ŷ₂", val: out[1] },
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="drafting-grid border border-[var(--rule)] bg-[var(--surface)] p-4 sm:p-6 lg:col-span-8">
        <svg
          viewBox="0 0 600 340"
          width={600}
          height={340}
          role="img"
          aria-label="Interactive 2-3-2 feedforward neural network schematic showing computed sigmoid activations."
          className="h-auto w-full"
        >
          <text x="16" y="24" fill="#585D57" fontSize="10" fontFamily="monospace">
            SCHEMATIC / BROWSER-ONLY 2→3→2 FORWARD PASS (SIGMOID)
          </text>

          {/* Input -> Hidden edges */}
          {inCoords.map((inp, i) =>
            hidCoords.map((hid, j) => {
              const weight = w1[j][i];
              const active = Math.abs(weight) > 1.0;
              return (
                <line
                  key={`ih-${i}-${j}`}
                  x1={inp.x}
                  y1={inp.y}
                  x2={hid.x}
                  y2={hid.y}
                  stroke={weight >= 0 ? "#181A18" : "#D64B29"}
                  strokeWidth={active ? 1.8 : 1.0}
                  strokeOpacity={0.25 + hid.val * 0.65}
                />
              );
            })
          )}

          {/* Hidden -> Output edges */}
          {hidCoords.map((hid, j) =>
            outCoords.map((o, k) => {
              const weight = w2[k][j];
              return (
                <line
                  key={`ho-${j}-${k}`}
                  x1={hid.x}
                  y1={hid.y}
                  x2={o.x}
                  y2={o.y}
                  stroke={weight >= 0 ? "#181A18" : "#D64B29"}
                  strokeWidth={1.3}
                  strokeOpacity={0.25 + o.val * 0.65}
                />
              );
            })
          )}

          {/* Nodes */}
          {inCoords.map((n) => (
            <g key={n.label}>
              <circle cx={n.x} cy={n.y} r="22" fill="#F5F4EF" stroke="#181A18" strokeWidth="1.5" />
              <text x={n.x} y={n.y - 2} textAnchor="middle" fill="#181A18" fontSize="11" fontFamily="monospace" fontWeight="600">
                {n.label}
              </text>
              <text x={n.x} y={n.y + 12} textAnchor="middle" fill="#585D57" fontSize="10" fontFamily="monospace">
                {n.val.toFixed(2)}
              </text>
            </g>
          ))}

          {hidCoords.map((n) => (
            <g key={n.label}>
              <circle
                cx={n.x}
                cy={n.y}
                r="24"
                fill="#FFFFFF"
                stroke="#181A18"
                strokeWidth="1.5"
              />
              <circle
                cx={n.x}
                cy={n.y}
                r={Math.max(4, n.val * 18)}
                fill="#D64B29"
                fillOpacity="0.18"
              />
              <text x={n.x} y={n.y - 2} textAnchor="middle" fill="#181A18" fontSize="11" fontFamily="monospace" fontWeight="600">
                {n.label}
              </text>
              <text x={n.x} y={n.y + 12} textAnchor="middle" fill="#585D57" fontSize="10" fontFamily="monospace">
                {n.val.toFixed(2)}
              </text>
            </g>
          ))}

          {outCoords.map((n) => (
            <g key={n.label}>
              <circle cx={n.x} cy={n.y} r="24" fill="#181A18" />
              <text x={n.x} y={n.y - 2} textAnchor="middle" fill="#F5F4EF" fontSize="11" fontFamily="monospace" fontWeight="600">
                {n.label}
              </text>
              <text x={n.x} y={n.y + 12} textAnchor="middle" fill="#D8DCD6" fontSize="10" fontFamily="monospace">
                {n.val.toFixed(2)}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="border border-[var(--rule)] bg-[var(--surface)] p-6 lg:col-span-4">
        <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
          Signal Controls
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
          Adjust normalized inputs to observe how positive (ink) and negative (vermilion)
          weights propagate through the hidden layer.
        </p>

        <div className="mt-6 space-y-5">
          <div>
            <div className="flex justify-between font-mono text-xs">
              <label htmlFor="slider-x1">Input x₁</label>
              <span>{x1.toFixed(2)}</span>
            </div>
            <input
              id="slider-x1"
              type="range"
              min="-1"
              max="1"
              step="0.05"
              value={x1}
              onChange={(e) => setX1(parseFloat(e.target.value))}
              className="mt-2 w-full accent-[var(--accent)]"
            />
          </div>

          <div>
            <div className="flex justify-between font-mono text-xs">
              <label htmlFor="slider-x2">Input x₂</label>
              <span>{x2.toFixed(2)}</span>
            </div>
            <input
              id="slider-x2"
              type="range"
              min="-1"
              max="1"
              step="0.05"
              value={x2}
              onChange={(e) => setX2(parseFloat(e.target.value))}
              className="mt-2 w-full accent-[var(--accent)]"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setX1(0.85);
              setX2(-0.6);
            }}
            className="min-h-[38px] cursor-pointer border border-[var(--rule)] px-3 py-1.5 font-mono text-[11px] hover:border-[var(--fg)]"
          >
            Preset A (+ / −)
          </button>
          <button
            type="button"
            onClick={() => {
              setX1(-0.7);
              setX2(0.8);
            }}
            className="min-h-[38px] cursor-pointer border border-[var(--rule)] px-3 py-1.5 font-mono text-[11px] hover:border-[var(--fg)]"
          >
            Preset B (− / +)
          </button>
        </div>

        <p className="mt-6 border-t border-[var(--rule)] pt-4 font-mono text-[11px] text-[var(--muted)]">
          Explanatory browser math only — no external model, inference API, or ML library.
        </p>
      </div>
    </div>
  );
}
