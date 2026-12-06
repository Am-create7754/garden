import {
  CalendarCheck,
  CalendarClock,
  ClipboardCheck,
  FileX,
  MapPin,
  MessagesSquare,
  Ruler,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

export const iconMap = { CalendarCheck, CalendarClock, ClipboardCheck, FileX, MapPin, MessagesSquare, Ruler, ShieldCheck, Sparkles }

export function DynamicIcon({ name, ...props }) {
  const C = iconMap[name] || Sparkles
  return <C {...props} />
}

/** Minimal brand glyphs (lucide no longer ships brand icons). */
export function SocialIcon({ name, className = 'h-4 w-4' }) {
  const common = { className, viewBox: '0 0 24 24', 'aria-hidden': true }
  if (name === 'Facebook')
    return (
      <svg {...common} fill="currentColor">
        <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4A21 21 0 0 0 14.3 4c-2.3 0-3.8 1.4-3.8 3.9v2.6H8v3h2.5V21h3Z" />
      </svg>
    )
  if (name === 'Instagram')
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
        <circle cx="12" cy="12" r="3.8" />
        <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
      </svg>
    )
  return (
    <svg {...common} fill="currentColor">
      <path d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3Z" />
      <path d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22Z" opacity=".75" />
      <path d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 0 0 0 9.2L6.4 14Z" opacity=".55" />
      <path d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4L6.4 10C7.2 7.7 9.4 6 12 6Z" opacity=".9" />
    </svg>
  )
}
