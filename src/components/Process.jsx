import { ArrowRight, Camera } from 'lucide-react'
import { business, media, processSteps, smsHref } from '../data/businessData.js'
import { useEstimate } from '../context/EstimateContext.jsx'
import SectionHeading from './ui/SectionHeading.jsx'
import Reveal from './ui/Reveal.jsx'
import Img from './ui/Img.jsx'
import PhotoReveal from './ui/PhotoReveal.jsx'

export default function Process() {
  const { requestEstimate } = useEstimate()
  return (
    <section aria-labelledby="process-title" className="on-dark relative isolate overflow-hidden bg-forest py-20 text-white sm:py-28 lg:py-32">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <PhotoReveal direction="down" parallax={10} duration={1.6} className="h-full w-full opacity-25 mix-blend-luminosity">
          <Img src={media.stripes} alt="" sizes="100vw" className="h-full w-full object-cover" />
        </PhotoReveal>
        <div className="absolute inset-0 bg-gradient-to-b from-forest via-forest/85 to-forest" />
      </div>

      <div className="container-page">
        <SectionHeading
          dark
          align="center"
          id="process-title"
          eyebrow="How it works"
          title={
            <>
              Get a beautiful yard <span className="text-lime italic">without the hassle.</span>
            </>
          }
        />

        <ol className="relative mt-16 grid gap-6 md:grid-cols-3 md:gap-0 lg:mt-20">
          {/* connector line */}
          <span className="absolute top-[3.1rem] right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-lime/0 via-lime/50 to-lime/0 md:block" aria-hidden="true" />
          {processSteps.map((s, i) => (
            <Reveal as="li" key={s.number} delay={0.12 * i} className="relative flex gap-5 md:flex-col md:items-center md:px-8 md:text-center">
              <span className="relative grid h-[4.5rem] w-[4.5rem] shrink-0 place-items-center rounded-full border border-lime/40 bg-forest-deep font-display text-[1.7rem] text-lime md:h-[6.2rem] md:w-[6.2rem] md:text-[2.4rem]">
                {s.number}
              </span>
              <div className="pb-6 md:pb-0">
                <p className="text-[0.66rem] font-bold tracking-[0.22em] text-white/50 uppercase md:mt-8">Step {s.number}</p>
                <h3 className="mt-2 text-[1.75rem] leading-tight md:text-3xl">{s.title}</h3>
                <p className="mt-3 max-w-sm leading-relaxed text-white/70 md:mx-auto">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.3} className="mt-14 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:mt-16">
          <button type="button" onClick={() => requestEstimate()} className="btn-lime group">
            Start with step 01
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </button>
          <a href={smsHref(business.sms.photoMessage)} className="btn-ghost-light">
            <Camera className="h-4 w-4" aria-hidden="true" />
            Or text us a photo
          </a>
        </Reveal>
      </div>
    </section>
  )
}
