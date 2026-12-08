// Six agents in an arrowhead formation (a "vyuha"), led by the planner.
const LINKS: [number, number, number, number][] = [
  [32, 14, 21, 29],
  [32, 14, 43, 29],
  [21, 29, 12, 46],
  [21, 29, 32, 46],
  [43, 29, 32, 46],
  [43, 29, 52, 46],
];
const FOLLOWERS: [number, number][] = [
  [21, 29],
  [43, 29],
  [12, 46],
  [32, 46],
  [52, 46],
];

export function VyuhaMark({ size = 42, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`vyuha-mark ${className}`.trim()}
      height={size}
      viewBox="0 0 64 64"
      width={size}
    >
      <rect x="2" y="2" width="60" height="60" rx="14" fill="#121a33" />
      <rect x="2.5" y="2.5" width="59" height="59" rx="13.5" fill="none" stroke="#f59e0b" strokeOpacity=".35" />
      <g stroke="#f59e0b" strokeOpacity=".6" strokeWidth="2.5" strokeLinecap="round">
        {LINKS.map(([x1, y1, x2, y2]) => (
          <line key={`${x1}-${y1}-${x2}-${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} />
        ))}
      </g>
      {FOLLOWERS.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4.2" fill="#38bdf8" />
      ))}
      <circle cx="32" cy="14" r="5.4" fill="#f59e0b" />
    </svg>
  );
}
