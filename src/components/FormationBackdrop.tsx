// Decorative backdrop: agent formations drawn in code, replacing the old video.
// Each formation is the same arrowhead as the logo: a leader and five followers.

const SHAPE: [number, number][] = [
  [0, 0],
  [-1, 1.4],
  [1, 1.4],
  [-2, 3],
  [0, 3],
  [2, 3],
];
const EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 3],
  [1, 4],
  [2, 4],
  [2, 5],
];

const FORMATIONS = [
  { x: 130, y: 120, s: 46, delay: "0s" },
  { x: 1080, y: 170, s: 54, delay: "-4s" },
  { x: 170, y: 600, s: 38, delay: "-8s" },
  { x: 1030, y: 590, s: 42, delay: "-2s" },
  { x: 600, y: 700, s: 24, delay: "-6s" },
];

export function FormationBackdrop() {
  return (
    <div className="vyuha-relay-media" aria-hidden="true">
      <svg className="vyuha-formation" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="vyuha-glow" cx="50%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.16" />
            <stop offset="55%" stopColor="#2563eb" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#0b1020" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1200" height="800" fill="url(#vyuha-glow)" />
        {FORMATIONS.map((f) => {
          const pts = SHAPE.map(([dx, dy]) => [f.x + dx * f.s, f.y + dy * f.s] as const);
          return (
            <g key={`${f.x}-${f.y}`} className="vyuha-formation-unit" style={{ animationDelay: f.delay }}>
              {EDGES.map(([a, b]) => (
                <line
                  key={`${a}-${b}`}
                  x1={pts[a][0]}
                  y1={pts[a][1]}
                  x2={pts[b][0]}
                  y2={pts[b][1]}
                  stroke="#f59e0b"
                  strokeOpacity="0.22"
                  strokeWidth={Math.max(1, f.s / 30)}
                />
              ))}
              {pts.map(([cx, cy], i) => (
                <circle
                  key={i}
                  className={i === 0 ? "vyuha-formation-lead" : undefined}
                  cx={cx}
                  cy={cy}
                  r={(i === 0 ? 0.16 : 0.12) * f.s}
                  fill={i === 0 ? "#f59e0b" : "#38bdf8"}
                  fillOpacity={i === 0 ? 0.7 : 0.45}
                />
              ))}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
