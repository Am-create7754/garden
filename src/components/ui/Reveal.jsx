import { motion } from 'framer-motion'

/** Subtle fade-and-rise on scroll. Disabled automatically for reduced motion. */
export default function Reveal({ children, delay = 0, y = 24, className = '', as = 'div', ...rest }) {
  const Comp = motion[as]
  return (
    <Comp
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </Comp>
  )
}
