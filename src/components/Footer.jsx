import { Link } from 'react-router-dom'
import { Clock, Mail, MapPin, MessageSquareText, Phone } from 'lucide-react'
import { business, mailHref, navLinks, serviceAreas, services, smsHref, telHref } from '../data/businessData.js'
import { useEstimate } from '../context/EstimateContext.jsx'
import Logo from './ui/Logo.jsx'
import NavAnchor from './NavAnchor.jsx'
import { SocialIcon } from './ui/icons.jsx'

const year = new Date().getFullYear()

export default function Footer() {
  const { showService, requestEstimate } = useEstimate()
  const colHead = 'text-[0.66rem] font-bold tracking-[0.22em] text-white/45 uppercase'
  const link = 'link-underline text-[0.92rem] text-white/80 hover:text-white'

  return (
    <footer className="on-dark relative bg-forest-ink pb-28 text-white lg:pb-0" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      {/* CTA band */}
      <div className="border-b border-white/10">
        <div className="container-page flex flex-col gap-6 py-12 sm:py-14 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-2xl font-display text-[2rem] leading-tight sm:text-[2.6rem]">
            Ready for a lawn you’re <span className="text-lime italic">proud to come home to?</span>
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => requestEstimate()} className="btn-lime">
              Get a free estimate
            </button>
            <a href={telHref} className="btn-ghost-light">
              <Phone className="h-4 w-4" aria-hidden="true" /> {business.phone.display}
            </a>
          </div>
        </div>
      </div>

      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="sm:col-span-2 lg:col-span-4">
          <NavAnchor href="#top" aria-label={`${business.fullName} — back to top`} className="inline-block">
            <Logo light />
          </NavAnchor>
          <p className="mt-6 font-display text-2xl text-lime-soft italic">{business.tagline}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/60">{business.description}</p>
          <ul className="mt-7 flex gap-2" aria-label="Social media">
            {business.social.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${business.name} on ${s.name} (opens in a new tab)`}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-lime hover:text-lime"
                >
                  <SocialIcon name={s.name} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <p className={colHead}>Explore</p>
          <ul className="mt-5 space-y-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <NavAnchor href={l.href} className={link}>
                  {l.label}
                </NavAnchor>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className={colHead}>Services</p>
          <ul className="mt-5 space-y-3">
            {services.map((s) => (
              <li key={s.id}>
                <button type="button" onClick={() => showService(s.id)} className={`${link} text-left`}>
                  {s.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className={colHead}>Contact</p>
          <ul className="mt-5 space-y-3.5 text-[0.92rem]">
            <li>
              <a href={telHref} className="flex items-center gap-3 text-white/85 hover:text-white">
                <Phone className="h-4 w-4 text-lime" aria-hidden="true" /> {business.phone.display}
              </a>
            </li>
            <li>
              <a href={smsHref(business.sms.photoMessage)} className="flex items-center gap-3 text-white/85 hover:text-white">
                <MessageSquareText className="h-4 w-4 text-lime" aria-hidden="true" /> Text us a photo
              </a>
            </li>
            <li>
              <a href={mailHref} className="flex items-center gap-3 break-all text-white/85 hover:text-white">
                <Mail className="h-4 w-4 shrink-0 text-lime" aria-hidden="true" /> {business.email}
              </a>
            </li>
            <li className="flex items-start gap-3 text-white/70">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
              {business.location.city}, {business.location.region} · {business.location.areaLabel}
            </li>
            <li className="flex items-start gap-3 text-white/70">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
              <dl className="grid grid-cols-[auto_auto] gap-x-3 gap-y-1 text-[0.85rem]">
                {business.hours.map((h) => (
                  <div key={h.days} className="contents">
                    <dt className="text-white/55">{h.days}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </li>
          </ul>
        </div>

        <div className="border-t border-white/10 pt-8 sm:col-span-2 lg:col-span-12">
          <p className={colHead}>Service areas</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.9rem] text-white/70">
            {serviceAreas.map((a) => (
              <li key={a.name}>
                <button type="button" onClick={() => requestEstimate({ area: a.name })} className="link-underline hover:text-white">
                  {a.name}, OH
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-7 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {business.fullName}. All rights reserved.
          </p>
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            <span>Demonstration website · fictional brand · placeholder contact details</span>
            <Link to="/credits" className="link-underline hover:text-white">
              Photo &amp; video credits
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
