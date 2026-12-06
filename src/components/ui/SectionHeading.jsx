import Reveal from './Reveal.jsx'

export default function SectionHeading({ eyebrow, title, intro, align = 'left', dark = false, id, className = '' }) {
  const center = align === 'center'
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && <p className={`eyebrow ${dark ? 'text-lime' : 'text-turf'} ${center ? 'justify-center' : ''}`}>{eyebrow}</p>}
      <h2
        id={id}
        className={`mt-5 text-[2.35rem] leading-[1.05] sm:text-5xl lg:text-[3.6rem] ${dark ? 'text-white' : 'text-forest'}`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-6 text-base leading-relaxed sm:text-lg ${dark ? 'text-white/75' : 'text-moss'} ${center ? 'mx-auto' : ''} max-w-2xl`}>
          {intro}
        </p>
      )}
    </Reveal>
  )
}
