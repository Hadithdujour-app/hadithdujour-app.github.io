/** Petite ornementation : filet doré avec étoile à 8 branches. */
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 text-gold ${className}`} aria-hidden="true">
      <span className="h-px w-14 bg-gradient-to-r from-transparent to-gold/60" />
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M12 2l2.4 4.8L19.7 4.3 17.2 9.6 22 12l-4.8 2.4 2.5 5.3-5.3-2.5L12 22l-2.4-4.8-5.3 2.5 2.5-5.3L2 12l4.8-2.4-2.5-5.3 5.3 2.5z" />
      </svg>
      <span className="h-px w-14 bg-gradient-to-l from-transparent to-gold/60" />
    </div>
  );
}

export function Logo({ size = 36, withText = true }: { size?: number; withText?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
        <path d="M8 44V22C8 11 15 5 24 3c9 2 16 8 16 19v22z" fill="rgb(var(--primary))" />
        <path d="M13 44V23c0-8 4.5-13 11-15 6.5 2 11 7 11 15v21z" fill="none" stroke="rgb(var(--gold))" strokeWidth="1.2" />
        <path d="M24 17l2.2 4.4 4.8-.1-2.9 3.9 2.9 3.9-4.8-.1L24 33l-2.2-4.4-4.8.1 2.9-3.9-2.9-3.9 4.8.1z" fill="rgb(var(--gold))" />
      </svg>
      {withText && (
        <span className="flex items-baseline gap-2">
          <span className="font-display text-2xl font-semibold tracking-[0.18em] text-primary">NOUR</span>
          <span className="font-arabic text-xl text-gold" lang="ar">نور</span>
        </span>
      )}
    </span>
  );
}
