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
      <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden="true">
        <defs>
          <linearGradient id="lg-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#14745a" /><stop offset="1" stopColor="#0a3d2f" /></linearGradient>
          <radialGradient id="lg-sun" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#f6dd8f" /><stop offset="1" stopColor="#d9b45a" /></radialGradient>
        </defs>
        <rect width="512" height="512" rx="112" fill="url(#lg-bg)" />
        <path d="M256 78v34M130 130l24 24M382 130l-24 24M84 234h34M394 234h34" stroke="#e9cf84" strokeWidth="12" strokeLinecap="round" fill="none" />
        <circle cx="256" cy="214" r="66" fill="url(#lg-sun)" />
        <path d="M256 322c-46-30-104-34-148-18v100c44-14 102-10 148 18 46-28 104-32 148-18V304c-44-16-102-12-148 18z" fill="#f7efd6" />
        <path d="M256 322v100" stroke="#0f5a45" strokeWidth="8" strokeLinecap="round" />
      </svg>
      {withText && (
        <span className="flex items-baseline gap-2">
          <span className="font-display text-xl font-semibold text-primary">Hadith du jour</span>
          <span className="font-arabic text-lg text-gold" lang="ar">حديث اليوم</span>
        </span>
      )}
    </span>
  );
}
