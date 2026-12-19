export function LocationBadge({ location }: { location: string }) {
  return (
    <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[var(--bg-card)] border border-[var(--border)] rounded-full px-4 py-1.5 shadow-sm whitespace-nowrap">
      <span className="font-mono text-xs text-[var(--text-muted)]">
        📍 {location}
      </span>
    </div>
  );
}
