import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ExternalLink, Star } from 'lucide-react'
import { business, media, testimonials } from '../data/businessData.js'
import SectionHeading from './ui/SectionHeading.jsx'
import Reveal from './ui/Reveal.jsx'
import Img from './ui/Img.jsx'
import PhotoReveal from './ui/PhotoReveal.jsx'

function Stars({ rating }) {
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`Rating placeholder: ${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`h-4 w-4 ${i < rating ? 'fill-[#E8B33D] text-[#E8B33D]' : 'text-moss/30'}`} aria-hidden="true" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [i, setI] = useState(0)
  const t = testimonials[i]
  const go = (d) => setI((v) => (v + d + testimonials.length) % testimonials.length)

  return (
    <section aria-labelledby="reviews-title" className="relative overflow-hidden bg-beige py-20 sm:py-28 lg:py-36">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="reviews-title"
            eyebrow="Reviews"
            title={
              <>
                Neighbors who <span className="text-turf italic">love their lawns.</span>
              </>
            }
          />
          <Reveal delay={0.1} className="flex flex-wrap items-center gap-3">
            <span className="demo-badge text-[#8a5a00]">Sample content · Not real reviews</span>
            {business.googleReviewsUrl && (
              <a href={business.googleReviewsUrl} target="_blank" rel="noreferrer" className="btn-ghost-dark min-h-10 px-4 text-[0.7rem]">
                Read our Google reviews <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </Reveal>
        </div>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <figure className="relative flex h-full flex-col rounded-[4px] bg-cream p-7 sm:p-10 lg:p-14">
              <span className="pointer-events-none absolute top-2 right-6 font-display text-[9rem] leading-none text-turf/12 select-none sm:text-[12rem]" aria-hidden="true">
                &rdquo;
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <Stars rating={t.rating} />
                <span className="rounded-[2px] bg-forest/8 px-2.5 py-1 text-[0.65rem] font-bold tracking-[0.16em] text-forest uppercase">{t.service}</span>
              </div>
              <div className="relative mt-6 min-h-[11rem] sm:min-h-[9.5rem]">
                <AnimatePresence mode="wait">
                  <motion.blockquote
                    key={t.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4 }}
                    className="font-display text-[1.55rem] leading-snug text-forest sm:text-[2rem]"
                    aria-live="polite"
                  >
                    “{t.text}”
                  </motion.blockquote>
                </AnimatePresence>
              </div>
              <figcaption className="mt-auto flex flex-wrap items-end justify-between gap-6 pt-10">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-forest font-display text-lg text-lime" aria-hidden="true">
                    {t.area.slice(0, 1)}
                  </span>
                  <div>
                    <p className="font-bold text-charcoal">
                      {t.name} <span className="font-semibold text-moss">(placeholder)</span>
                    </p>
                    <p className="text-sm text-moss">{t.area}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => go(-1)} aria-label="Previous review" className="grid h-11 w-11 place-items-center rounded-full border border-forest/20 text-forest hover:border-forest hover:bg-forest hover:text-white">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button type="button" onClick={() => go(1)} aria-label="Next review" className="grid h-11 w-11 place-items-center rounded-full border border-forest/20 text-forest hover:border-forest hover:bg-forest hover:text-white">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.12} className="flex flex-col gap-6 lg:col-span-5">
            <PhotoReveal direction="left" parallax={6} delay={0.15} className="relative hidden aspect-[16/10] rounded-[4px] sm:block">
              <Img src={media.homeShrubs} alt="Two-story home with neatly shaped shrubs and red azaleas along the front walk" sizes="(min-width:1024px) 38vw, 100vw" className="h-full w-full object-cover" />
            </PhotoReveal>
            <ul className="border-t border-forest/15" aria-label="All sample reviews">
              {testimonials.map((r, idx) => (
                <li key={r.id} className="border-b border-forest/15">
                  <button
                    type="button"
                    onClick={() => setI(idx)}
                    aria-pressed={idx === i}
                    className={`flex w-full items-center justify-between gap-4 py-4 text-left transition-colors ${idx === i ? 'text-forest' : 'text-moss hover:text-forest'}`}
                  >
                    <span className="flex items-center gap-3">
                      <span className={`h-2 w-2 rounded-full transition-colors ${idx === i ? 'bg-turf' : 'bg-moss/30'}`} aria-hidden="true" />
                      <span className="text-[0.92rem] font-bold">{r.area}</span>
                    </span>
                    <span className="text-xs font-semibold tracking-wide uppercase">{r.service}</span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="text-xs leading-relaxed text-moss">
              These are illustrative examples to show the layout. Replace them with genuine customer reviews (with permission)
              or connect your Google Business Profile reviews.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
