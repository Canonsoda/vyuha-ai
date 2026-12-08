import { ImageResponse } from "next/og";

export const alt = "Vyuha AI: agent formations for complex goals";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const LINKS = [
  [32, 14, 21, 29],
  [32, 14, 43, 29],
  [21, 29, 12, 46],
  [21, 29, 32, 46],
  [43, 29, 32, 46],
  [43, 29, 52, 46],
];
const FOLLOWERS = [
  [21, 29],
  [43, 29],
  [12, 46],
  [32, 46],
  [52, 46],
];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "0 96px",
          background: "linear-gradient(135deg, #0b1020 0%, #121a33 60%, #2a1d07 100%)",
          color: "#f5f7ff",
        }}
      >
        <svg width="300" height="300" viewBox="0 0 64 64">
          <rect x="2" y="2" width="60" height="60" rx="14" fill="#121a33" stroke="#f59e0b" strokeOpacity="0.35" />
          {LINKS.map(([x1, y1, x2, y2]) => (
            <line
              key={`${x1}-${y1}-${x2}-${y2}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#f59e0b"
              strokeOpacity="0.6"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          ))}
          {FOLLOWERS.map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4.2" fill="#38bdf8" />
          ))}
          <circle cx="32" cy="14" r="5.4" fill="#f59e0b" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", marginLeft: 64 }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>Vyuha AI</div>
          <div style={{ fontSize: 38, color: "#a3adc8", marginTop: 12, maxWidth: 640 }}>
            One complex goal. A live, validated formation of AI agents.
          </div>
          <div style={{ display: "flex", marginTop: 36, fontSize: 28, color: "#f59e0b" }}>
            Plan · Delegate · Validate · Synthesize
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
