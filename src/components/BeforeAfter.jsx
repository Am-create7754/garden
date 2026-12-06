import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { ChevronLeft, ChevronRight, Info, MoveHorizontal } from 'lucide-react'
import { projects } from '../data/businessData.js'
import { useEstimate } from '../context/EstimateContext.jsx'
import SectionHeading from './ui/SectionHeading.jsx'
import Reveal from './ui/Reveal.jsx'

function CompareSlider({ project }) {
  const wrap = useRef(null)
  const outer = useRef(null)
  const [pos, setPos] = useState(50)
  const [dragging, setDragging] = useState(false)
  const [touched, setTouched] = useState(false)
  const inView = useInView(outer, { once: true, amount: 0.5 })
  const raf = useRef(0)
  const posRef = useRef(50)
  useEffect(() => {
    posRef.current = pos
  }, [pos])

  const setFromClientX = useCallback((x) => {
    const r = wrap.current.getBoundingClientRect()
    setPos(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)))
  }, [])

  // Smoothly glide to a value (used for hint + before/after buttons).
  const glideTo = useCallback((target, duration = 700) => {
    cancelAnimationFrame(raf.current)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return setPos(target)
    let start
    const from = posRef.current
    const step = (t) => {
      start ??= t
      const k = Math.min(1, (t - start) / duration)
      const e = 1 - Math.pow(1 - k, 3)
      setPos(from + (target - from) * e)
      if (k < 1) raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
  }, [])

  // One-time "hint" sweep the first time the slider is seen.
  useEffect(() => {
    if (!inView || touched) return
    const t1 = setTimeout(() => glideTo(28, 900), 1300)
    const t2 = setTimeout(() => glideTo(50, 900), 2300)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [inView, touched, glideTo])

  useEffect(() => {
    glideTo(50, 500)
  }, [project.id, glideTo])

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  const onPointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    cancelAnimationFrame(raf.current)
    setTouched(true)
    setDragging(true)
    wrap.current.setPointerCapture(e.pointerId)
    setFromClientX(e.clientX)
  }
  const onPointerMove = (e) => dragging && setFromClientX(e.clientX)
  const onPointerUp = () => setDragging(false)

  const onKeyDown = (e) => {
    const map = { ArrowLeft: -5, ArrowRight: 5, PageDown: -20, PageUp: 20 }
    if (e.key in map) {
      e.preventDefault()
      setTouched(true)
      cancelAnimationFrame(raf.current)
      setPos((p) => Math.min(100, Math.max(0, p + map[e.key])))
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault()
      setTouched(true)
      glideTo(e.key === 'Home' ? 0 : 100, 400)
    }
  }

  return (
    <div ref={outer}>
      <motion.div
        ref={wrap}
        initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
        animate={{ clipPath: inView ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)' }}
        transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={`relative aspect-[4/3] w-full touch-pan-y overflow-hidden rounded-[4px] bg-forest-deep select-none sm:aspect-[16/10] ${
          dragging ? 'cursor-grabbing' : 'cursor-ew-resize'
        }`}
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={project.id}
            className="absolute inset-0"
            initial={{ clipPath: 'inset(0% 0% 0% 100%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 1, transition: { duration: 1 } }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.2 }}
              animate={{ scale: inView ? 1 : 1.2 }}
              transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* After (full) */}
              <img
                src={project.after.lg}
                srcSet={`${project.after.sm} 820w, ${project.after.lg} 1800w`}
                sizes="(min-width:1024px) 66vw, 100vw"
                alt={`After: ${project.alt}`}
                loading="lazy"
                decoding="async"
                draggable="false"
                className="absolute inset-0 h-full w-full object-cover"
              />
              {/* Before (clipped) */}
              <img
                src={project.before.lg}
                srcSet={`${project.before.sm} 820w, ${project.before.lg} 1800w`}
                sizes="(min-width:1024px) 66vw, 100vw"
                alt={`Before${project.simulated ? ' (simulated)' : ''}: the same view prior to service`}
                loading="lazy"
                decoding="async"
                draggable="false"
                className="absolute inset-0 h-full w-full object-cover"
                style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Labels */}
        <div
          className="pointer-events-none absolute top-4 left-4 flex flex-col items-start gap-1.5 transition-opacity duration-300"
          style={{ opacity: pos > 14 ? 1 : 0 }}
        >
          <span className="rounded-[2px] bg-charcoal/80 px-3 py-1.5 text-[0.66rem] font-bold tracking-[0.2em] text-white uppercase backdrop-blur">
            Before
          </span>
          {project.simulated && (
            <span className="rounded-[2px] bg-white/85 px-2 py-1 text-[0.58rem] font-bold tracking-[0.14em] text-charcoal uppercase">
              Simulated
            </span>
          )}
        </div>
        <span
          className="pointer-events-none absolute top-4 right-4 rounded-[2px] bg-lime px-3 py-1.5 text-[0.66rem] font-bold tracking-[0.2em] text-forest-ink uppercase transition-opacity duration-300"
          style={{ opacity: pos < 86 ? 1 : 0 }}
        >
          After
        </span>

        {/* Handle */}
        <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
          <div className="absolute inset-y-0 -left-px w-0.5 bg-white shadow-[0_0_12px_rgb(0_0_0/0.35)]" />
          <button
            type="button"
            role="slider"
            aria-label="Before and after comparison. Use left and right arrow keys to compare."
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            aria-valuetext={`${Math.round(pos)}% before image shown`}
            onKeyDown={onKeyDown}
            className="pointer-events-auto absolute top-1/2 left-0 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 cursor-grab place-items-center rounded-full bg-white text-forest shadow-[0_8px_30px_rgb(0_0_0/0.35)] transition-transform hover:scale-105 focus-visible:ring-4 focus-visible:ring-lime focus-visible:outline-none active:cursor-grabbing"
          >
            <MoveHorizontal className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        {!touched && (
          <span className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-charcoal/70 px-3.5 py-1.5 text-[0.7rem] font-semibold whitespace-nowrap text-white backdrop-blur">
            Drag to compare
          </span>
        )}
      </motion.div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="inline-flex rounded-[3px] border border-white/15 p-1" role="group" aria-label="Quick view">
          {[
            ['Before', 100],
            ['Compare', 50],
            ['After', 0],
          ].map(([label, v]) => {
            const on = Math.round(pos) === v
            return (
              <button
                key={label}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setTouched(true)
                  glideTo(v, 600)
                }}
                className={`min-h-10 rounded-[2px] px-3.5 text-[0.7rem] font-bold tracking-[0.14em] uppercase transition-colors sm:px-4 ${
                  on ? 'bg-white text-forest-ink' : 'text-white/70 hover:text-white'
                }`}
              >
                {label}
              </button>
            )
          })}
        </div>
        <p className="hidden text-xs text-white/50 sm:block">Drag, tap or use arrow keys</p>
      </div>
    </div>
  )
}

export default function BeforeAfter() {
  const [index, setIndex] = useState(0)
  const project = projects[index]
  const { requestEstimate } = useEstimate()
  const anySimulated = projects.some((p) => p.simulated)
  const go = (d) => setIndex((i) => (i + d + projects.length) % projects.length)

  return (
    <section
      id="our-work"
      aria-labelledby="work-title"
      className="on-dark grain relative overflow-hidden bg-forest-ink py-20 text-white sm:py-28 lg:py-36"
    >
      <div className="stripes-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-page relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            dark
            className="lg:col-span-8"
            id="work-title"
            eyebrow="Our work · Before & after"
            title={
              <>
                See the difference a little care <span className="text-lime italic">can make.</span>
              </>
            }
          />
          {anySimulated && (
            <Reveal delay={0.1} className="lg:col-span-4">
              <p className="flex gap-3 rounded-[3px] border border-white/15 bg-white/5 p-4 text-[0.8rem] leading-relaxed text-white/70">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
                <span>
                  <strong className="text-white">Demonstration gallery.</strong> “After” photos are real landscapes; the
                  “before” views are digital simulations of the same photo, not customer projects. Replace with your own
                  project pairs before launch.
                </span>
              </p>
            </Reveal>
          )}
        </div>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-8">
            <CompareSlider project={project} />
          </Reveal>

          <div className="min-w-0 lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                aria-live="polite"
              >
                <p className="text-[0.7rem] font-bold tracking-[0.22em] text-lime uppercase">{project.category}</p>
                <h3 className="mt-3 text-3xl leading-tight sm:text-4xl">{project.title}</h3>
                <p className="mt-4 leading-relaxed text-white/70">{project.description}</p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex items-center gap-3">
              <button type="button" onClick={() => go(-1)} aria-label="Previous project" className="grid h-11 w-11 place-items-center rounded-full border border-white/25 hover:border-white hover:bg-white/10">
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next project" className="grid h-11 w-11 place-items-center rounded-full border border-white/25 hover:border-white hover:bg-white/10">
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
              <span className="ml-2 font-display text-lg text-white/60">
                <span className="text-white">0{index + 1}</span> / 0{projects.length}
              </span>
            </div>

            <ul className="no-scrollbar -mx-5 mt-8 flex gap-3 overflow-x-auto px-5 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-2" aria-label="Choose a project">
              {projects.map((p, i) => (
                <motion.li
                  key={p.id}
                  initial={{ opacity: 0, y: 24, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.7, delay: 0.15 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                  className="w-40 shrink-0 sm:w-48 lg:w-auto"
                >
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-pressed={i === index}
                    aria-label={`Show project: ${p.title}`}
                    className={`group block w-full text-left transition-opacity ${i === index ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}
                  >
                    <span className={`relative block aspect-[4/3] overflow-hidden rounded-[3px] ring-2 ring-offset-2 ring-offset-forest-ink transition ${i === index ? 'ring-lime' : 'ring-transparent'}`}>
                      <img src={p.after.sm} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </span>
                    <span className="mt-2 block text-[0.78rem] font-semibold text-white/90">{p.title}</span>
                  </button>
                </motion.li>
              ))}
            </ul>

            <button type="button" onClick={() => requestEstimate()} className="btn-lime mt-10 w-full sm:w-auto">
              Start your transformation
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
