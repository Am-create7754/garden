import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, MapPin, Phone } from 'lucide-react'
import { business, serviceAreas, telHref } from '../data/businessData.js'
import { useEstimate } from '../context/EstimateContext.jsx'
import SectionHeading from './ui/SectionHeading.jsx'
import Reveal from './ui/Reveal.jsx'

// Simple equirectangular projection for a stylized (not GIS-accurate) map.
const BOUNDS = { west: -83.24, north: 40.18 }
const K = 1750
const COS = Math.cos((40 * Math.PI) / 180)
const project = (lat, lng) => [(lng - BOUNDS.west) * COS * K, (BOUNDS.north - lat) * K]
const path = (pts) => pts.map(([la, ln], i) => `${i ? 'L' : 'M'}${project(la, ln).map((n) => n.toFixed(1)).join(' ')}`).join(' ')

const rivers = [
  // Scioto River (approximate)
  [[40.17, -83.13], [40.13, -83.12], [40.1, -83.115], [40.05, -83.092], [40.0, -83.06], [39.965, -83.012], [39.94, -83.005], [39.9, -83.012], [39.84, -82.995]],
  // Olentangy River (approximate)
  [[40.18, -83.022], [40.13, -83.03], [40.08, -83.022], [40.03, -83.02], [39.99, -83.016], [39.962, -83.01]],
  // Alum Creek (approximate)
  [[40.18, -82.94], [40.12, -82.935], [40.06, -82.945], [39.99, -82.93], [39.92, -82.95], [39.86, -82.96]],
]

// I-270 outerbelt, roughly
const outerbelt = (() => {
  const [cx, cy] = project(39.995, -82.995)
  return { cx, cy, rx: 0.128 * COS * K * 1.12, ry: 0.128 * K * 0.95 }
})()

export default function ServiceAreas() {
  const [selected, setSelected] = useState(serviceAreas[0].name)
  const [hovered, setHovered] = useState(null)
  const { requestEstimate } = useEstimate()
  const focusName = hovered || selected
  const [cx, cy] = project(39.99, -83.01)

  return (
    <section id="service-areas" aria-labelledby="areas-title" className="relative bg-cream py-20 sm:py-28 lg:py-36">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            id="areas-title"
            eyebrow="Service areas"
            title={
              <>
                Local lawn care. <span className="text-turf italic">Right around the corner.</span>
              </>
            }
            intro={`Our crews work neighborhoods throughout ${business.location.areaLabel}. Pick your community to start an estimate — or call if you're just outside the list.`}
          />

          <Reveal delay={0.1}>
            <ul className="mt-10 grid grid-cols-2 border-t border-line" aria-label="Communities we serve">
              {serviceAreas.map((a) => {
                const on = a.name === selected
                return (
                  <li key={a.name} className="border-b border-line odd:border-r">
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setSelected(a.name)}
                      onMouseEnter={() => setHovered(a.name)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(a.name)}
                      onBlur={() => setHovered(null)}
                      className={`flex min-h-14 w-full items-center gap-2.5 px-3 py-3 text-left text-[0.92rem] font-bold transition-colors sm:px-4 ${
                        on ? 'bg-forest text-white' : 'text-forest hover:bg-beige'
                      }`}
                    >
                      <MapPin className={`h-4 w-4 shrink-0 ${on ? 'text-lime' : 'text-turf'}`} aria-hidden="true" />
                      {a.name}
                    </button>
                  </li>
                )
              })}
            </ul>
            <p className="mt-4 text-xs text-moss">
              <span className="demo-badge mr-2 text-moss">Demo</span>
              Sample coverage list — confirm service areas with the business.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-7">
          <figure className="relative overflow-hidden rounded-t-[4px] border border-b-0 border-line bg-beige">
            <svg viewBox="0 20 560 540" className="block h-auto w-full" role="img" aria-label={`Stylized map of ${business.location.areaLabel} showing ${serviceAreas.map((a) => a.name).join(', ')}`}>
              <defs>
                <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
                  <path d="M28 0H0V28" fill="none" stroke="#14532D" strokeOpacity="0.06" />
                </pattern>
                <radialGradient id="halo">
                  <stop offset="0%" stopColor="#A3E635" stopOpacity="0.45" />
                  <stop offset="70%" stopColor="#A3E635" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#A3E635" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="560" height="600" fill="url(#grid)" />
              <circle cx={cx} cy={cy} r="250" fill="url(#halo)" />
              {rivers.map((r, i) => (
                <path key={i} d={path(r)} fill="none" stroke="#7FB6C9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
              ))}
              <ellipse
                cx={outerbelt.cx}
                cy={outerbelt.cy}
                rx={outerbelt.rx}
                ry={outerbelt.ry}
                fill="none"
                stroke="#202820"
                strokeOpacity="0.28"
                strokeWidth="3"
                strokeDasharray="1 0"
              />
              <text x={outerbelt.cx + outerbelt.rx - 6} y={outerbelt.cy - 8} fontSize="10" fontWeight="700" fill="#202820" opacity="0.4" textAnchor="end" letterSpacing="1.5">
                I-270
              </text>
              {serviceAreas.map((a) => {
                const [x, y] = project(a.lat, a.lng)
                const on = a.name === focusName
                const isHub = a.name === business.location.city
                return (
                  <g
                    key={a.name}
                    className="cursor-pointer"
                    onClick={() => setSelected(a.name)}
                    onMouseEnter={() => setHovered(a.name)}
                    onMouseLeave={() => setHovered(null)}
                    aria-hidden="true"
                  >
                    {on && (
                      <circle cx={x} cy={y} r="22" fill="#16A34A" opacity="0.18">
                        <animate attributeName="r" values="14;26;14" dur="2.4s" repeatCount="indefinite" />
                      </circle>
                    )}
                    <circle cx={x} cy={y} r={isHub ? 9 : 7} fill={on ? '#14532D' : '#F8FAF5'} stroke="#14532D" strokeWidth="2.5" />
                    {isHub && <circle cx={x} cy={y} r="3" fill={on ? '#A3E635' : '#14532D'} />}
                    <text
                      x={x + 14}
                      y={y + 4.5}
                      className={on ? 'text-[26px] font-extrabold sm:text-[16px]' : 'text-[22px] font-semibold sm:text-[13px]'}
                      fill="#14532D"
                      style={{ paintOrder: 'stroke', stroke: '#EDE9DF', strokeWidth: 5, strokeLinejoin: 'round' }}
                    >
                      {a.name}
                    </text>
                  </g>
                )
              })}
            </svg>

            <figcaption id="map-cap" className="absolute top-4 left-4 rounded-[2px] bg-cream/90 px-2.5 py-1 text-[0.6rem] font-bold tracking-[0.18em] text-moss uppercase">
              Stylized coverage map · approximate
            </figcaption>
          </figure>
          {/* Selected area bar */}
          <div className="on-dark rounded-b-[4px] bg-forest-ink px-5 py-5 text-white sm:px-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22 }}
                className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
                aria-live="polite"
              >
                <div>
                  <p className="text-[0.62rem] font-bold tracking-[0.22em] text-lime uppercase">Now serving</p>
                  <p className="mt-1 font-display text-[1.7rem] leading-none">{selected}, OH</p>
                </div>
                <div className="flex flex-col gap-2 sm:items-end">
                  <button type="button" onClick={() => requestEstimate({ area: selected })} className="btn-lime min-h-11 px-5 text-[0.72rem]">
                    Get an estimate in {selected}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <a href={telHref} className="flex items-center gap-2 text-xs font-semibold text-white/65 hover:text-white">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" /> Nearby but not listed? Call {business.phone.display}
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
