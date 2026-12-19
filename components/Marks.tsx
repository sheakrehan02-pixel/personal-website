export function CompetitionSources({ sources, heading = 'Competition figures' }: { sources: { label: string; href: string }[]; heading?: string }) {
  return (
    <aside aria-label={heading} className="competition-sources">
      <div className="mono">{heading}</div>
      {sources.map(source => (
        <a key={source.href} href={source.href} target="_blank" rel="noopener noreferrer">
          {source.label} <Arrow angle={-45} size={15} />
        </a>
      ))}
    </aside>
  );
}

export function Arrow({ angle = 0, size = 20 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.55" style={{ transform: `rotate(${angle}deg)` }}>
      <path d="M3 12h17M13 5l7 7-7 7" />
    </svg>
  );
}

export function Star() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C13 9 15 11 24 12 15 13 13 15 12 24 11 15 9 13 0 12 9 11 11 9 12 0Z" />
    </svg>
  );
}

export function Monogram() {
  return (
    <svg aria-hidden="true" width="66" height="46" viewBox="0 0 80 50" fill="currentColor">
      <g transform="translate(5 10) skewX(-15)">
        <path fillRule="evenodd" d="M9 30V1h18c14 0 14 17 3 19l7 10h-9l-9-15h7c6 0 6-8 1-8H16v23Z"/>
        <path d="M65 1H49C35 1 35 18 47 18h7c4 0 4 6-1 6H35l4 6h15c14 0 15-17 2-17h-7c-5 0-4-6 0-6h13Z"/>
      </g>
      <path d="M7 32C-12 60 77 17 72 11 77 20-22 68 7 32Z" stroke="currentColor" strokeWidth="1.1" />
      <path fill="var(--amber)" d="M70 0q.7 8.2 9 9-8.3.8-9 9-.8-8.2-9-9 8.2-.8 9-9"/>
    </svg>
  );
}
