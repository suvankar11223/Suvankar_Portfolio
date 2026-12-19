import { PROJECTS, TIMELINE_SOURCE_CAPTION } from "@/content/projects";

const AXIS_START = Date.UTC(2025, 11, 1); // 2025-12-01
const AXIS_END = Date.UTC(2027, 0, 1); // 2027-01-01
const AXIS_SPAN = AXIS_END - AXIS_START;

function toPercent(isoDate: string): number {
  const [y, m, d] = isoDate.split("-").map(Number);
  const ts = Date.UTC(y, m - 1, d);
  const pct = ((ts - AXIS_START) / AXIS_SPAN) * 100;
  return Math.min(100, Math.max(0, pct));
}

function getMonthBoundaries() {
  const months: { iso: string; pct: number; label: string; major: boolean }[] = [];
  const shortNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  for (let idx = 0; idx <= 13; idx++) {
    const d = new Date(Date.UTC(2025, 11 + idx, 1));
    const y = d.getUTCFullYear();
    const m = d.getUTCMonth();
    const iso = `${y}-${String(m + 1).padStart(2, "0")}-01`;
    const major = m === 0 || m === 3 || m === 6 || m === 9;
    months.push({
      iso,
      pct: toPercent(iso),
      label: `${shortNames[m]} '${String(y).slice(2)}`,
      major,
    });
  }
  return months;
}

export function BuildTimeline() {
  const months = getMonthBoundaries();

  return (
    <div
      aria-label="Repository commit timeline"
      className="mt-10 border border-[var(--grid)] bg-[var(--white)] p-5 sm:p-8"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--grid)] pb-4">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--carbon)]">
          Build Timeline (First Commit → Last Commit)
        </p>
        <p className="font-mono text-[11px] text-[var(--graphite)]">
          12 Dec 2025 – 19 Dec 2026
        </p>
      </div>

      {/* Month axis labels (hidden on mobile per DESIGN §9a) */}
      <div className="relative mt-6 hidden h-6 md:block" aria-hidden="true">
        <div className="ml-56 relative h-full">
          {months
            .filter((m) => m.major)
            .map((m) => (
              <span
                key={m.iso}
                style={{ left: `${m.pct}%` }}
                className="absolute top-0 -translate-x-1/2 font-mono text-[10px] uppercase tracking-wider text-[var(--graphite)]"
              >
                {m.label}
              </span>
            ))}
        </div>
      </div>

      {/* Rows */}
      <div className="mt-3 divide-y divide-[var(--grid)]">
        {PROJECTS.map((project) => {
          const leftPct = toPercent(project.firstCommit);
          const rightPct = toPercent(project.lastCommit);
          const widthPct = Math.max(0.8, rightPct - leftPct);

          return (
            <div
              key={project.slug}
              className="flex flex-col gap-2 py-4 md:flex-row md:items-center md:gap-0"
            >
              <div className="md:w-56 md:shrink-0 md:pr-4">
                <p className="font-display text-sm font-semibold text-[var(--carbon)]">
                  {project.index} · {project.title}
                </p>
                <p className="font-mono text-[10px] text-[var(--graphite)]">
                  {project.commitSummaryLabel}
                </p>
              </div>

              <div className="relative h-8 flex-1 bg-[var(--paper)]/60">
                {/* Real month boundary hairlines */}
                {months.map((m) => (
                  <span
                    key={m.iso}
                    style={{ left: `${m.pct}%` }}
                    className="pointer-events-none absolute inset-y-0 w-px bg-[var(--grid)]/80"
                    aria-hidden="true"
                  />
                ))}

                {/* Thin span line first -> last */}
                <span
                  style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                  className="absolute top-1/2 h-px -translate-y-1/2 bg-[var(--carbon)]/55"
                  aria-hidden="true"
                />

                {/* Commit day ticks (taller = more commits) */}
                {project.commitDays.map((day) => {
                  const pct = toPercent(day.date);
                  const heightPx = Math.min(24, 10 + day.count * 2);
                  return (
                    <span
                      key={day.date}
                      title={`${day.date}: ${day.count} commit${day.count > 1 ? "s" : ""}`}
                      style={{ left: `${pct}%`, height: `${heightPx}px` }}
                      className="absolute top-1/2 w-[3px] -translate-x-1/2 -translate-y-1/2 bg-[var(--vermilion)]"
                      aria-hidden="true"
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-4 font-mono text-[11px] text-[var(--graphite)]">
        {TIMELINE_SOURCE_CAPTION}
      </p>
    </div>
  );
}
