/** Greenhaven emblem: a leaf rising from a freshly cut lawn line. */
export function LogoMark({ className = 'h-10 w-10', tone = 'default' }) {
  const bg = tone === 'light' ? '#F8FAF5' : '#14532D'
  const fg = tone === 'light' ? '#14532D' : '#A3E635'
  const line = tone === 'light' ? '#14532D' : '#F8FAF5'
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="24" fill={bg} />
      <path d="M12.5 34.5C12.5 21 20.5 12.6 35.5 11.5c0 14.5-8.4 23-23 23Z" fill={fg} />
      <path d="M12.5 34.5 29 18" stroke={bg} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M19 27.5h6M22.5 23.8h5.2" stroke={bg} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M9 38.5h30" stroke={line} strokeWidth="1.6" strokeLinecap="round" opacity=".85" />
    </svg>
  )
}

export default function Logo({ light = false, compact = false }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark className="h-10 w-10 shrink-0 sm:h-11 sm:w-11" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.45rem] tracking-[0.06em] sm:text-[1.6rem] ${light ? 'text-white' : 'text-forest'}`}
        >
          GREENHAVEN
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[0.55rem] font-bold tracking-[0.28em] uppercase ${light ? 'text-white/70' : 'text-moss'}`}
          >
            Landscaping &amp; Lawn Care
          </span>
        )}
      </span>
    </span>
  )
}
