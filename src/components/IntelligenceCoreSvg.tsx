export function IntelligenceCoreSvg({ className = "" }: { className?: string }) {
  // Deterministic parametric twisted-torus projection for zero-JS / instant SSR render
  const rings = 18;
  const segments = 36;
  const cx = 240;
  const cy = 205;
  const R = 96;
  const r = 38;
  const tilt = 0.58;

  const paths: string[] = [];
  for (let i = 0; i < rings; i++) {
    const u = (i / rings) * Math.PI * 2;
    const pts: string[] = [];
    for (let j = 0; j <= segments; j++) {
      const v = (j / segments) * Math.PI * 2;
      const twist = v + u * 0.5;
      const x3 = (R + r * Math.cos(twist)) * Math.cos(u);
      const y3 = (R + r * Math.cos(twist)) * Math.sin(u);
      const z3 = r * Math.sin(twist);

      const yRot = y3 * Math.cos(tilt) - z3 * Math.sin(tilt);
      const xProj = cx + x3 * 1.04;
      const yProj = cy + yRot * 0.94;
      pts.push(`${j === 0 ? "M" : "L"}${xProj.toFixed(1)},${yProj.toFixed(1)}`);
    }
    paths.push(pts.join(" "));
  }

  return (
    <svg
      viewBox="0 0 480 420"
      width={480}
      height={420}
      role="img"
      aria-label="Parametric toroidal wireframe diagram representing Suvankar Nayak's systems and applied ML engineering focus."
      className={`h-full w-full select-none ${className}`}
    >
      {/* Subtle drafting axes & orbital bounds */}
      <line x1="24" y1="205" x2="456" y2="205" stroke="#DADCD5" strokeWidth="1" strokeDasharray="3 4" />
      <line x1="240" y1="32" x2="240" y2="378" stroke="#DADCD5" strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="240" cy="205" r="154" fill="none" stroke="#DADCD5" strokeWidth="1" />
      <ellipse
        cx="240"
        cy="205"
        rx="168"
        ry="72"
        transform="rotate(-14 240 205)"
        fill="none"
        stroke="#B8BDB4"
        strokeWidth="0.9"
        strokeDasharray="4 4"
      />

      {/* Parametric wireframe */}
      <g fill="none" stroke="#181A18" strokeWidth="0.85" strokeOpacity="0.62">
        {paths.map((d, idx) => (
          <path key={idx} d={d} />
        ))}
      </g>

      {/* Vermilion focal locator node */}
      <circle cx="364" cy="172" r="5" fill="#D64B29" />
      <circle cx="364" cy="172" r="11" fill="none" stroke="#D64B29" strokeWidth="1" strokeOpacity="0.55" />
    </svg>
  );
}
