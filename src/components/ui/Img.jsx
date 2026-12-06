import { useEffect, useRef, useState } from 'react'

/**
 * Responsive image using the two generated sizes (820w / 1800w).
 * Lazy-loads by default and fades in from a soft blur once decoded,
 * so photos never "pop" onto the page. Pass priority for above-the-fold images.
 */
export default function Img({ src, alt, sizes = '100vw', priority = false, className = '', fade = true, ...rest }) {
  const ref = useRef(null)
  const [loaded, setLoaded] = useState(!fade)

  // Cached images can finish before React attaches onLoad.
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth) setLoaded(true)
  }, [src])

  return (
    <img
      ref={ref}
      src={src.lg}
      srcSet={`${src.sm} 820w, ${src.lg} 1800w`}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      draggable="false"
      onLoad={() => setLoaded(true)}
      className={`${className} transition-[opacity,filter] duration-[900ms] ease-out motion-reduce:transition-none ${
        loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-md'
      }`}
      {...rest}
    />
  )
}
