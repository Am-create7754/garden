import { useRef } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'

export const CURTAIN_EASE = [0.76, 0, 0.24, 1] // deliberate in/out "curtain"
const SETTLE_EASE = [0.22, 1, 0.36, 1]

export const clipFrom = {
  up: 'inset(100% 0% 0% 0%)',
  down: 'inset(0% 0% 100% 0%)',
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
}
export const CLIP_OPEN = 'inset(0% 0% 0% 0%)'

/**
 * Editorial photo entrance: a clip-path "curtain" wipe while the image inside
 * settles from a gentle zoom. Optional scroll parallax keeps large photos alive
 * after they appear. Reduced-motion users get a plain fade.
 *
 * Visibility is observed on the unclipped outer box — IntersectionObserver
 * reports a fully clip-pathed element as invisible, so it can't watch itself.
 */
export default function PhotoReveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 1.25,
  parallax = 0, // e.g. 8 → image drifts ±8% while scrolling past
  className = '',
  amount = 0.25,
}) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { once: true, amount })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`${-parallax}%`, `${parallax}%`])

  if (reduce) {
    return (
      <div ref={ref} className={`relative ${className}`}>
        <motion.div
          className="absolute inset-0 overflow-hidden rounded-[inherit]"
          initial={{ opacity: 0 }}
          animate={{ opacity: inView ? 1 : 0 }}
          transition={{ duration: 0.6 }}
        >
          {children}
        </motion.div>
      </div>
    )
  }

  const restScale = parallax ? 1 + (parallax * 2.2) / 100 : 1
  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        className="absolute inset-0 overflow-hidden rounded-[inherit]"
        initial={{ clipPath: clipFrom[direction] }}
        animate={{ clipPath: inView ? CLIP_OPEN : clipFrom[direction] }}
        transition={{ duration, delay, ease: CURTAIN_EASE }}
      >
        <motion.div style={parallax ? { y } : undefined} className="h-full w-full">
          <motion.div
            className="h-full w-full"
            initial={{ scale: restScale + 0.22 }}
            animate={{ scale: inView ? restScale : restScale + 0.22 }}
            transition={{ duration: duration + 0.5, delay, ease: SETTLE_EASE }}
          >
            {children}
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
