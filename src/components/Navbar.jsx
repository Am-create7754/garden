import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Camera, Menu, Phone, X, ArrowRight, Clock } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import Logo from './ui/Logo.jsx'
import NavAnchor from './NavAnchor.jsx'
import { business, navLinks, smsHref, telHref } from '../data/businessData.js'
import { useEstimate } from '../context/EstimateContext.jsx'

function useActiveSection(ids, enabled) {
  const [active, setActive] = useState('top')
  useEffect(() => {
    if (!enabled) return
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [ids, enabled])
  return active
}

const sectionIds = navLinks.map((l) => l.href.slice(1))

export default function Navbar() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const menuBtn = useRef(null)
  const panelRef = useRef(null)
  const restoreFocus = useRef(false)
  const closeMenu = (restore = false) => {
    restoreFocus.current = restore
    setOpen(false)
  }
  const { requestEstimate } = useEstimate()
  const active = useActiveSection(sectionIds, isHome)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mobile menu: lock scroll, close on Escape, keep focus inside, restore focus.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const btn = menuBtn.current
    const first = panelRef.current?.querySelector('a, button')
    first?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') closeMenu(true)
      if (e.key === 'Tab' && panelRef.current) {
        const f = [...panelRef.current.querySelectorAll('a, button')]
        const firstEl = f[0]
        const lastEl = f[f.length - 1]
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault()
          lastEl.focus()
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault()
          firstEl.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
      if (restoreFocus.current) btn?.focus({ preventScroll: true })
    }
  }, [open])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const close = () => mq.matches && setOpen(false)
    mq.addEventListener('change', close)
    return () => mq.removeEventListener('change', close)
  }, [])

  const solid = scrolled || !isHome
  const light = !solid

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar — desktop only, collapses on scroll */}
      <div
        className={`hidden overflow-hidden bg-forest-ink text-white/80 transition-[max-height,opacity] duration-500 lg:block ${
          solid ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100'
        }`}
      >
        <div className="container-page flex h-10 items-center justify-between text-[0.72rem] font-semibold tracking-wide">
          <p className="flex items-center gap-5">
            <span>Serving {business.location.areaLabel}, {business.location.regionName}</span>
            <span className="h-3 w-px bg-white/25" />
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
              {business.hoursShort}
            </span>
          </p>
          <a href={smsHref(business.sms.photoMessage)} className="on-dark group flex items-center gap-2 text-white hover:text-lime">
            <Camera className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
            <span className="tracking-[0.14em] uppercase">Text us a photo</span>
            <span className="text-white/50 group-hover:text-lime">for a quick quote</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div
        className={`transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          solid ? 'bg-cream/92 shadow-[0_1px_0_rgb(32_40_32/0.08),0_12px_30px_-18px_rgb(20_83_45/0.35)] backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <nav aria-label="Primary" className="container-page flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
          <NavAnchor href="#top" className={`shrink-0 ${light ? 'on-dark' : ''}`} aria-label={`${business.fullName} — home`}>
            <Logo light={light} />
          </NavAnchor>

          <ul className="hidden items-center gap-1 lg:flex xl:gap-2">
            {navLinks.map((l) => {
              const isActive = isHome && active === l.href.slice(1) && l.href !== '#top'
              return (
                <li key={l.href}>
                  <NavAnchor
                    href={l.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative px-3 py-2 text-[0.82rem] font-semibold transition-colors ${
                      light ? 'on-dark text-white/85 hover:text-white' : 'text-charcoal/75 hover:text-forest'
                    } ${isActive ? (light ? 'text-white' : 'text-forest') : ''}`}
                  >
                    {l.label}
                    <span
                      className={`absolute inset-x-3 -bottom-0.5 h-0.5 origin-left bg-turf transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </NavAnchor>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={telHref}
              className={`hidden items-center gap-2.5 text-sm font-bold md:flex ${light ? 'on-dark text-white' : 'text-forest'}`}
            >
              <span className={`grid h-9 w-9 place-items-center rounded-full ${light ? 'bg-white/15' : 'bg-forest/8'}`}>
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className={`text-[0.6rem] tracking-[0.18em] uppercase ${light ? 'text-white/60' : 'text-moss'}`}>Call or text</span>
                {business.phone.display}
              </span>
            </a>
            <button type="button" onClick={() => requestEstimate()} className="btn-lime hidden min-h-11 px-5 sm:inline-flex">
              Get a free estimate
            </button>
            <a
              href={telHref}
              aria-label={`Call ${business.phone.display}`}
              className={`grid h-11 w-11 place-items-center rounded-full md:hidden ${light ? 'on-dark bg-white/15 text-white' : 'bg-forest/8 text-forest'}`}
            >
              <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
            <button
              ref={menuBtn}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              className={`grid h-11 w-11 place-items-center rounded-full lg:hidden ${light ? 'on-dark bg-white/15 text-white' : 'bg-forest text-white'}`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="on-dark fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-forest-ink text-white lg:hidden"
          >
            <div className="container-page flex h-[4.5rem] shrink-0 items-center justify-between">
              <NavAnchor href="#top" onClick={() => setOpen(false)} aria-label="Home">
                <Logo light />
              </NavAnchor>
              <button
                type="button"
                onClick={() => closeMenu(true)}
                aria-label="Close menu"
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <ul className="container-page mt-4 flex-1">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.04, duration: 0.4 }}
                  className="border-b border-white/10"
                >
                  <NavAnchor
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 font-display text-[2rem] leading-none"
                  >
                    {l.label}
                    <ArrowRight className="h-5 w-5 text-lime" aria-hidden="true" />
                  </NavAnchor>
                </motion.li>
              ))}
            </ul>
            <div className="container-page grid shrink-0 gap-3 py-8 pb-[max(2rem,env(safe-area-inset-bottom))]">
              <button
                type="button"
                className="btn-lime w-full"
                onClick={() => {
                  setOpen(false)
                  requestEstimate()
                }}
              >
                Get a free estimate
              </button>
              <div className="grid grid-cols-2 gap-3">
                <a href={telHref} className="btn-ghost-light px-3">
                  <Phone className="h-4 w-4" aria-hidden="true" /> Call
                </a>
                <a href={smsHref(business.sms.photoMessage)} className="btn-ghost-light px-3 whitespace-nowrap">
                  <Camera className="h-4 w-4" aria-hidden="true" /> Text photo
                </a>
              </div>
              <p className="mt-2 text-center text-xs text-white/50">{business.hoursShort}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
