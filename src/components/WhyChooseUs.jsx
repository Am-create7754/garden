import { business, media, whyPoints } from '../data/businessData.js'
import { useEstimate } from '../context/EstimateContext.jsx'
import Reveal from './ui/Reveal.jsx'
import Img from './ui/Img.jsx'
import PhotoReveal from './ui/PhotoReveal.jsx'
import { motion } from 'framer-motion'
import { DynamicIcon } from './ui/icons.jsx'

export default function WhyChooseUs() {
  const { requestEstimate } = useEstimate()
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-beige py-20 sm:py-28 lg:py-36">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Editorial photo collage */}
        <div className="relative lg:col-span-6">
          <PhotoReveal direction="up" parallax={7} className="aspect-[4/5] rounded-[4px] sm:aspect-[5/5] lg:aspect-[4/5]">
            <Img
              src={media.why}
              alt="Landscaped front yard with a curved stone retaining wall, trimmed shrubs, fresh mulch and a green lawn"
              sizes="(min-width:1024px) 45vw, 100vw"
              className="h-full w-full object-cover"
            />
          </PhotoReveal>
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: 2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -bottom-10 -left-2 w-[58%] rounded-[4px] border-[6px] border-beige shadow-2xl sm:-bottom-12 sm:left-auto sm:-right-6 sm:w-[48%] lg:-right-10"
          >
            <PhotoReveal direction="right" delay={0.6} duration={1.1} className="aspect-[4/3]">
              <Img
                src={media.crew}
                alt="Two lawn-care professionals mowing and trimming a residential lawn"
                sizes="(min-width:1024px) 22vw, 55vw"
                className="h-full w-full object-cover"
              />
            </PhotoReveal>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="absolute top-5 left-5 rounded-[2px] bg-cream/95 px-3 py-1.5 text-[0.62rem] font-bold tracking-[0.2em] text-forest uppercase"
          >
            Crisp edges · Clean beds
          </motion.p>
        </div>

        <div className="pt-6 lg:col-span-6 lg:pt-4">
          <Reveal>
            <p className="eyebrow text-turf">About {business.name}</p>
            <h2 id="about-title" className="mt-5 text-[2.35rem] leading-[1.05] text-forest sm:text-5xl lg:text-[3.6rem]">
              We take pride in <span className="text-turf italic">the details.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-moss sm:text-lg">
              {business.name} is a locally operated lawn and landscape company caring for homes across{' '}
              {business.location.areaLabel}. We keep things simple: show up when we say we will, do careful work, and
              leave every property looking like someone truly cares for it.
            </p>
          </Reveal>

          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {whyPoints.map((p, i) => (
              <Reveal as="li" key={p.title} delay={0.06 * i} className="border-t border-forest/15 pt-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-forest text-lime">
                    <DynamicIcon name={p.icon} className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3 className="font-sans text-[1.02rem] font-extrabold tracking-tight text-forest">{p.title}</h3>
                </div>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-moss">{p.text}</p>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.2} className="mt-12 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => requestEstimate()} className="btn-forest">
              Get your free estimate
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
