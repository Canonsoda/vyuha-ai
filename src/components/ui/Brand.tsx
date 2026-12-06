import { VyuhaMark } from "./VyuhaMark";

export function VyuhaBrand({
  compact = false,
  tagline,
}: {
  compact?: boolean;
  tagline?: string;
}) {
  return (
    <div className={`vyuha-brand${compact ? " is-compact" : ""}`}>
      <VyuhaMark size={compact ? 34 : 42} />
      <div className="vyuha-brand-copy">
        <span className="vyuha-wordmark">Vyuha AI</span>
        {tagline ? <span className="vyuha-tagline">{tagline}</span> : null}
      </div>
    </div>
  );
}
