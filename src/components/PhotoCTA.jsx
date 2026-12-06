import { useState } from 'react'
import { motion } from 'framer-motion'
import { Camera, Check, Copy, MessageSquareText } from 'lucide-react'
import { BASE, business, smsHref } from '../data/businessData.js'
import Reveal from './ui/Reveal.jsx'

const bubble = (side) => ({
  hidden: { opacity: 0, scale: 0.6, x: side === 'right' ? 16 : -16 },
  show: { opacity: 1, scale: 1, x: 0, transition: { type: 'spring', stiffness: 380, damping: 26 } },
})

function PhoneMockup() {
  return (
    <motion.div
      className="relative mx-auto w-[min(100%,330px)]"
      aria-hidden="true"
      initial={{ opacity: 0, y: 70, rotate: -7 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="rounded-[2.6rem] bg-charcoal p-3 shadow-[0_50px_100px_-30px_rgb(20_83_45/0.55)]">
        <div className="overflow-hidden rounded-[2rem] bg-white">
          <div className="flex flex-col items-center gap-1 border-b border-line bg-cream px-4 pt-5 pb-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-forest font-display text-lime">G</span>
            <span className="text-xs font-bold text-charcoal">{business.name}</span>
          </div>
          <motion.div
            className="space-y-2.5 px-3.5 py-5 text-[0.8rem] leading-snug"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            variants={{ show: { transition: { staggerChildren: 0.55, delayChildren: 0.5 } } }}
          >
            <motion.div variants={bubble('right')} className="ml-auto w-[72%] origin-bottom-right overflow-hidden rounded-2xl rounded-br-md bg-turf/10 p-1">
              <img src={`${BASE}images/before-porch-sm.webp`} alt="" className="aspect-[4/3] w-full rounded-xl object-cover" loading="lazy" />
            </motion.div>
            <motion.p variants={bubble('right')} className="ml-auto w-fit max-w-[80%] origin-bottom-right rounded-2xl rounded-br-md bg-turf px-3.5 py-2 text-white">
              Hi! Could you quote weekly mowing for this yard? We’re in Worthington.
            </motion.p>
            <motion.p variants={bubble('left')} className="w-fit max-w-[82%] origin-bottom-left rounded-2xl rounded-bl-md bg-beige px-3.5 py-2 text-charcoal">
              Thanks for the photo! Happy to help — what’s the street address?
            </motion.p>
            <motion.p variants={bubble('right')} className="ml-auto w-fit max-w-[80%] origin-bottom-right rounded-2xl rounded-br-md bg-turf px-3.5 py-2 text-white">
              Sure, it’s…
            </motion.p>
          </motion.div>
          <div className="flex items-center gap-2 border-t border-line px-3 py-3">
            <Camera className="h-4 w-4 text-moss" />
            <span className="flex-1 rounded-full border border-line px-3 py-1.5 text-[0.7rem] text-moss/70">Text message</span>
          </div>
        </div>
      </div>
      <span className="absolute -right-3 -bottom-3 rounded-[2px] bg-cream px-2.5 py-1 text-[0.58rem] font-bold tracking-[0.18em] text-moss uppercase shadow">
        Example conversation
      </span>
    </motion.div>
  )
}

export default function PhotoCTA() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(business.sms.display)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section aria-labelledby="photo-title" className="relative overflow-hidden bg-cream py-20 sm:py-28">
      <div className="container-page">
        <div className="grid items-center gap-14 rounded-[4px] border border-line bg-beige px-6 py-12 sm:px-12 sm:py-16 lg:grid-cols-12 lg:gap-10 lg:px-16">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-turf">Text us a photo</p>
            <h2 id="photo-title" className="mt-5 text-[2.35rem] leading-[1.05] text-forest sm:text-5xl lg:text-[3.6rem]">
              Not sure what your <span className="text-turf italic">yard needs?</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-moss sm:text-lg">
              Send us a picture of your yard and tell us what you're looking for. We'll help you figure out the next step.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href={smsHref(business.sms.photoMessage)} className="btn-forest group">
                <MessageSquareText className="h-4 w-4 text-lime" aria-hidden="true" />
                Text us a photo
              </a>
              <button type="button" onClick={copy} className="btn-ghost-dark">
                {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                {copied ? 'Number copied' : `Copy ${business.sms.display}`}
              </button>
            </div>
            <p className="mt-4 text-sm text-moss" aria-live="polite">
              On a computer? Text <strong className="text-forest">{business.sms.display}</strong> from your phone.
            </p>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-5">
            <PhoneMockup />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
