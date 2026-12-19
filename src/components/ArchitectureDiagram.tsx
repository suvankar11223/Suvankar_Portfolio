"use client";

import { useState } from "react";
import type { ArchitectureNode } from "@/content/projects";

export function ArchitectureDiagram({
  nodes,
  projectTitle,
}: {
  nodes: ArchitectureNode[];
  projectTitle: string;
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = nodes[selectedIdx] ?? nodes[0];

  return (
    <div className="border border-[var(--grid)] bg-[var(--white)] p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--grid)] pb-4">
        <span className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--graphite)]">
          Interactive Architecture / {projectTitle}
        </span>
        <span className="font-mono text-[11px] text-[var(--graphite)]">
          Select a node (Tab / Enter) to inspect
        </span>
      </div>

      {/* Keyboard-accessible node strip */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" role="tablist" aria-label={`${projectTitle} architecture stages`}>
        {nodes.map((node, idx) => {
          const isSelected = idx === selectedIdx;
          return (
            <button
              key={node.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedIdx(idx)}
              className={`cursor-pointer border p-4 text-left transition-colors ${
                isSelected
                  ? "border-[var(--vermilion)] bg-[var(--paper)]"
                  : "border-[var(--grid)] bg-[var(--white)] hover:border-[var(--carbon)]"
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className={isSelected ? "text-[var(--vermilion-ink)]" : "text-[var(--graphite)]"}>
                  {node.step}
                </span>
                {idx < nodes.length - 1 ? (
                  <span className="text-[var(--graphite)]" aria-hidden="true">→</span>
                ) : null}
              </div>
              <p className="font-display mt-2 text-base font-semibold text-[var(--carbon)]">
                {node.title}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected node detail panel */}
      {active ? (
        <div
          role="tabpanel"
          className="mt-5 border-l-2 border-[var(--vermilion)] bg-[var(--paper)] p-4"
        >
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--vermilion-ink)]">
            Stage {active.step} — {active.title}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--carbon)]">
            {active.detail}
          </p>
        </div>
      ) : null}
    </div>
  );
}
