import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Check, MessageSquareText, Pause, Phone, Play } from 'lucide-react'
import { business, media, services, smsHref, telHref } from '../data/businessData.js'
import { useEstimate } from '../context/EstimateContext.jsx'

/** Only stream the background video on wide, landscape screens without data-saver or reduced motion. */
function useCanPlayVideo() {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 768px) and (min-aspect-ratio: 1/1)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const saveData = navigator.connection?.saveData === true
    const slow = /(^|-)2g$/.test(navigator.connection?.effectiveType || '')
    const update = () => setOk(wide.matches && !reduce.matches && !saveData && !slow)
    update()
    wide.addEventListener('change', update)
    reduce.addEventListener('change', update)
    return () => {
      wide.removeEventListener('change', update)
      reduce.removeEventListener('change', update)
    }
  }, [])
  return ok
}

function ContactPopover() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    if (!open) return
    const onDown = (e) => !ref.current?.contains(e.target) && setOpen(false)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className="btn-ghost-light w-full sm:w-auto"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        Call or text us
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18 }}
            className="absolute top-full left-0 z-20 mt-2 w-full min-w-[260px] overflow-hidden rounded-[4px] bg-cream text-charcoal shadow-2xl sm:w-72"
          >
            <a href={telHref} className="flex items-center gap-3 px-4 py-3.5 hover:bg-beige focus-visible:bg-beige">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-forest text-white">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="flex flex-col">
                <span className="text-sm font-bold">Call {business.phone.display}</span>
                <span className="text-xs text-moss">{business.hoursShort}</span>
              </span>
            </a>
            <a
              href={smsHref("Hi Greenhaven! I'd like a free estimate for my yard.")}
              className="flex items-center gap-3 border-t border-line px-4 py-3.5 hover:bg-beige focus-visible:bg-beige"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-lime text-forest-ink">
                <MessageSquareText className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="flex flex-col">
                <span className="text-sm font-bold">Text {business.sms.display}</span>
                <span className="text-xs text-moss">Photos welcome</span>
              </span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Hero() {
  const canPlay = useCanPlayVideo()
  const videoRef = useRef(null)
  const [videoReady, setVideoReady] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)
  const [paused, setPaused] = useState(false)
  const { requestEstimate, showService } = useEstimate()

  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play().catch(() => {})
      setPaused(false)
    } else {
      v.pause()
      setPaused(true)
    }
  }

  const showVideo = canPlay && !videoFailed
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 900], ['0%', reduce ? '0%' : '18%'])
  const contentY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -60])
  const contentOpacity = useTransform(scrollY, [0, 550], [1, reduce ? 1 : 0.15])
  const ease = [0.22, 1, 0.36, 1]

  return (
    <section id="top" aria-labelledby="hero-title" className="on-dark relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-forest-ink text-white">
      {/* Background media */}
      <motion.div className="absolute inset-0 -z-10" style={{ y: bgY }}>
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.14, filter: 'brightness(0.6)' }}
          animate={{ scale: 1, filter: 'brightness(1)' }}
          transition={{ duration: 2.8, ease: [0.22, 1, 0.36, 1] }}
        >
        <picture>
          <source media="(min-width: 768px) and (min-aspect-ratio: 1/1)" srcSet={`${media.heroPosterSm} 960w, ${media.heroPoster} 1920w`} sizes="100vw" />
          <img
            src={media.heroMobile.sm}
            srcSet={`${media.heroMobile.sm} 820w, ${media.heroMobile.lg} 1800w`}
            sizes="100vw"
            alt={media.heroMobileAlt}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full scale-[1.02] object-cover object-[50%_70%]"
          />
        </picture>
        {showVideo && (
          <video
            ref={videoRef}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ${videoReady ? 'opacity-100' : 'opacity-0'}`}
            src={media.heroVideo}
            poster={media.heroPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
          />
        )}
        </motion.div>
        {/* Natural, low-contrast overlays for legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-forest-ink/70 via-forest-ink/25 to-forest-ink/85 md:from-forest-ink/55 md:via-transparent md:to-forest-ink/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-ink/80 via-forest-ink/35 to-transparent" />
      </motion.div>

      <div className="container-page flex flex-1 flex-col justify-end pt-32 pb-10 sm:pt-40 lg:justify-center lg:pt-48 lg:pb-16">
        <motion.div className="max-w-[46rem]" style={{ y: contentY, opacity: contentOpacity }}>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="eyebrow text-lime"
          >
            Lawn care &amp; landscaping · {business.location.areaLabel}, OH
          </motion.p>
          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease }}
            className="mt-5 text-[2.9rem] leading-[0.98] sm:text-6xl md:text-7xl lg:text-[5.6rem]"
          >
            Your lawn deserves to look <em className="text-lime-soft">this good.</em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
          >
            Professional lawn care and landscaping across Greater Columbus. Reliable service, beautiful results and one less
            thing to worry about.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.38, ease }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-start"
          >
            <button type="button" onClick={() => requestEstimate()} className="btn-lime group">
              Get your free estimate
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
            <ContactPopover />
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.55 }}
            className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.82rem] font-medium text-white/80"
            aria-label="Why homeowners reach out"
          >
            {['Friendly local service', 'Fast responses', 'No obligation'].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-lime" aria-hidden="true" />
                {t}
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>

      {/* Core services indicator */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.7, ease }}
        className="relative border-t border-white/15 bg-forest-ink/40 backdrop-blur-md"
      >
        <div className="container-page flex items-stretch">
          <p className="hidden shrink-0 items-center pr-8 text-[0.65rem] font-bold tracking-[0.22em] text-white/55 uppercase xl:flex">
            What we do
          </p>
          <ul className="no-scrollbar -mx-5 flex flex-1 snap-x overflow-x-auto px-5 sm:mx-0 sm:px-0" aria-label="Core services">
            {services.map((s) => (
              <li key={s.id} className="shrink-0 snap-start sm:flex-1">
                <button
                  type="button"
                  onClick={() => showService(s.id)}
                  className="group flex h-full w-full items-center gap-3 border-l border-white/10 px-4 py-4 text-left transition-colors hover:bg-white/8 sm:px-5"
                >
                  <span className="font-display text-sm text-lime/80">{s.number}</span>
                  <span className="text-[0.8rem] font-semibold whitespace-nowrap text-white/90 group-hover:text-white">
                    {s.shortTitle}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {showVideo && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label={paused ? 'Play background video' : 'Pause background video'}
              className="ml-2 hidden shrink-0 items-center gap-2 border-l border-white/10 pl-5 text-[0.7rem] font-bold tracking-[0.16em] text-white/70 uppercase hover:text-white md:flex"
            >
              {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
              <span className="hidden lg:inline">{paused ? 'Play' : 'Pause'}</span>
            </button>
          )}
        </div>
      </motion.div>
    </section>
  )
}
