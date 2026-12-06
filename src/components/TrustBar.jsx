import { Star } from 'lucide-react'
import { googleRating, trustItems } from '../data/businessData.js'
import { DynamicIcon } from './ui/icons.jsx'

function GoogleRating() {
  if (!googleRating.enabled) return null
  const hasData = typeof googleRating.value === 'number' && typeof googleRating.count === 'number'
  return (
    <div className="flex items-center gap-4 lg:border-l lg:border-line lg:pl-8">
      <div className="flex flex-col">
        <div className="flex items-center gap-0.5" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${hasData && i < Math.round(googleRating.value) ? 'fill-[#E8B33D] text-[#E8B33D]' : 'text-moss/40'}`}
            />
          ))}
        </div>
        <p className="mt-1.5 text-[0.78rem] font-semibold text-charcoal">
          {hasData ? (
            <>
              {googleRating.value.toFixed(1)} on Google · {googleRating.count} reviews
            </>
          ) : (
            <>
              Google rating <span className="text-moss">— add your rating</span>
            </>
          )}
        </p>
      </div>
      {!hasData && <span className="demo-badge text-moss">Placeholder</span>}
    </div>
  )
}

export default function TrustBar() {
  const items = trustItems.filter((t) => t.confirmed)
  return (
    <section aria-label="Why homeowners trust us" className="border-b border-line bg-beige">
      <div className="container-page flex flex-col gap-6 py-7 lg:flex-row lg:items-center lg:justify-between lg:py-6">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-4 sm:flex sm:flex-wrap sm:items-center sm:gap-x-10">
          {items.map((t) => (
            <li key={t.id} className="flex items-center gap-3 text-[0.85rem] font-bold text-forest">
              <DynamicIcon name={t.icon} className="h-5 w-5 shrink-0 text-turf" strokeWidth={1.8} aria-hidden="true" />
              {t.label}
            </li>
          ))}
        </ul>
        <GoogleRating />
      </div>
    </section>
  )
}
