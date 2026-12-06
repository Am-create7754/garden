import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Check, MessageSquareText } from 'lucide-react'
import { services, smsHref } from '../data/businessData.js'
import { useEstimate } from '../context/EstimateContext.jsx'
import SectionHeading from './ui/SectionHeading.jsx'
import Reveal from './ui/Reveal.jsx'
import Img from './ui/Img.jsx'
import { CLIP_OPEN, CURTAIN_EASE, clipFrom } from './ui/PhotoReveal.jsx'

export default function Services() {
  const [activeId, setActiveId] = useState(services[0].id)
  const { requestEstimate, activeService } = useEstimate()
  const tabRefs = useRef({})
  const panelRef = useRef(null)
  const panelInView = useInView(panelRef, { once: true, amount: 0.2 })
  const active = services.find((s) => s.id === activeId)

  // Allow other sections (hero chips, footer) to open a specific service.
  useEffect(() => {
    if (activeService?.id) setActiveId(activeService.id)
  }, [activeService])

  // Keep the selected chip visible in the horizontal mobile scroller.
  useEffect(() => {
    const el = tabRefs.current[activeId]
    const list = el?.parentElement?.parentElement
    if (el && list && list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: el.offsetLeft - 20, behavior: 'smooth' })
    }
  }, [activeId])

  const onKeyDown = (e) => {
    const idx = services.findIndex((s) => s.id === activeId)
    let next = null
    if (['ArrowDown', 'ArrowRight'].includes(e.key)) next = services[(idx + 1) % services.length]
    if (['ArrowUp', 'ArrowLeft'].includes(e.key)) next = services[(idx - 1 + services.length) % services.length]
    if (e.key === 'Home') next = services[0]
    if (e.key === 'End') next = services[services.length - 1]
    if (next) {
      e.preventDefault()
      setActiveId(next.id)
      tabRefs.current[next.id]?.focus()
    }
  }

  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-cream py-20 sm:py-28 lg:py-36">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            id="services-title"
            eyebrow="Services"
            title={
              <>
                Everything your yard needs. <span className="text-turf italic">All in one place.</span>
              </>
            }
          />
          <Reveal delay={0.1} className="lg:col-span-5 lg:pb-2">
            <p className="text-base leading-relaxed text-moss sm:text-lg">
              One dependable team for weekly mowing, beds, cleanups and seasonal work — so your property looks cared for
              all year without juggling multiple contractors.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Service list (tabs) */}
          <div className="min-w-0 lg:col-span-5">
            <div className="no-scrollbar -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0 lg:overflow-visible">
              <div
                role="tablist"
                aria-label="Our services"
                aria-orientation="vertical"
                onKeyDown={onKeyDown}
                className="flex gap-2 lg:flex-col lg:gap-0 lg:border-t lg:border-line"
              >
                {services.map((s) => {
                  const selected = s.id === activeId
                  return (
                    <button
                      key={s.id}
                      ref={(el) => (tabRefs.current[s.id] = el)}
                      role="tab"
                      id={`tab-${s.id}`}
                      aria-selected={selected}
                      aria-controls="service-panel"
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActiveId(s.id)}
                      className={`group relative shrink-0 text-left transition-colors lg:w-full lg:border-b lg:border-line lg:py-6 ${
                        selected
                          ? 'rounded-[3px] bg-forest px-4 py-3 text-white lg:rounded-none lg:bg-transparent lg:px-0 lg:text-forest'
                          : 'rounded-[3px] border border-line bg-white px-4 py-3 text-charcoal lg:rounded-none lg:border-x-0 lg:border-t-0 lg:bg-transparent lg:px-0 hover:text-forest'
                      }`}
                    >
                      <span className="flex items-baseline gap-3 lg:gap-6">
                        <span className={`font-display text-sm lg:text-base ${selected ? 'text-lime lg:text-turf' : 'text-moss/70'}`}>
                          {s.number}
                        </span>
                        <span className="text-sm font-bold whitespace-nowrap lg:hidden">{s.shortTitle}</span>
                        <span className="hidden flex-1 font-display text-[1.65rem] leading-tight lg:block">{s.title}</span>
                        <ArrowRight
                          className={`hidden h-5 w-5 shrink-0 self-center transition-all duration-300 lg:block ${
                            selected ? 'translate-x-0 text-turf opacity-100' : '-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60'
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                      <span
                        className={`hidden overflow-hidden pl-[2.6rem] text-[0.95rem] leading-relaxed text-moss transition-all duration-500 lg:block ${
                          selected ? 'mt-2 max-h-24 opacity-100' : 'max-h-0 opacity-0'
                        }`}
                      >
                        {s.summary}
                      </span>
                      {selected && (
                        <motion.span layoutId="svc-indicator" className="absolute top-0 -left-5 hidden h-full w-[3px] bg-turf lg:block" />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-8 hidden lg:block">
              <button type="button" onClick={() => requestEstimate()} className="btn-ghost-dark">
                Not sure? Request a property walk-through
              </button>
            </div>
          </div>

          {/* Detail panel */}
          <div className="min-w-0 lg:col-span-7">
            <motion.div
              id="service-panel"
              role="tabpanel"
              aria-labelledby={`tab-${active.id}`}
              ref={panelRef}
              className="relative overflow-hidden rounded-[4px] bg-forest-ink lg:sticky lg:top-28"
            >
              <motion.div
                className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/11]"
                initial={{ clipPath: clipFrom.up }}
                animate={{ clipPath: panelInView ? CLIP_OPEN : clipFrom.up }}
                transition={{ duration: 1.2, ease: CURTAIN_EASE }}
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={active.id}
                    initial={{ clipPath: 'inset(0% 0% 0% 100%)' }}
                    animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                    exit={{ opacity: 1, transition: { duration: 0.9 } }}
                    transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                    className="absolute inset-0 overflow-hidden"
                  >
                    <motion.div
                      className="h-full w-full"
                      initial={{ scale: 1.18, x: '6%' }}
                      animate={{ scale: 1, x: '0%' }}
                      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Img src={active.image} alt={active.alt} sizes="(min-width:1024px) 58vw, 100vw" className="h-full w-full object-cover" />
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-ink/90 via-forest-ink/10 to-transparent" />
                <div className="absolute top-5 left-5 flex items-center gap-2 rounded-[2px] bg-cream/95 px-3 py-1.5 text-[0.65rem] font-bold tracking-[0.2em] text-forest uppercase">
                  Service {active.number} / 0{services.length}
                </div>
                <div className="absolute inset-x-0 bottom-0 overflow-hidden p-5 sm:p-8">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.h3
                      key={active.id}
                      initial={{ y: '110%' }}
                      animate={{ y: '0%' }}
                      exit={{ y: '-110%' }}
                      transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
                      className="text-3xl leading-tight text-white sm:text-[2.6rem]"
                    >
                      {active.title}
                    </motion.h3>
                  </AnimatePresence>
                </div>
              </motion.div>

              <div className="on-dark bg-forest-ink p-5 pt-2 text-white sm:p-8 sm:pt-3">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.35 }}
                  >
                    <p className="max-w-2xl text-[0.98rem] leading-relaxed text-white/80">{active.description}</p>
                    <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                      {active.includes.map((i) => (
                        <li key={i} className="flex items-center gap-2.5 text-sm font-semibold text-white/90">
                          <Check className="h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
                          {i}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <button type="button" onClick={() => requestEstimate({ service: active.formValue })} className="btn-lime group">
                        Request {active.shortTitle.toLowerCase()} estimate
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </button>
                      <a
                        href={smsHref(`Hi Greenhaven! I have a question about ${active.title.toLowerCase()}.`)}
                        className="btn-ghost-light"
                      >
                        <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                        Ask a question
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
