import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { business, photoCredits } from '../data/businessData.js'

export default function Credits() {
  useEffect(() => {
    document.title = `Photo & Video Credits | ${business.fullName}`
    window.scrollTo(0, 0)
    return () => {
      document.title = `${business.fullName} | Lawn Care & Landscaping in ${business.location.city}, ${business.location.region}`
    }
  }, [])
  return (
    <section className="bg-cream pt-36 pb-24 sm:pt-44">
      <div className="container-page max-w-4xl">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-forest hover:text-turf">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to home
        </Link>
        <h1 className="mt-6 text-5xl text-forest sm:text-6xl">Photo &amp; video credits</h1>
        <p className="mt-5 max-w-2xl leading-relaxed text-moss">
          This demonstration site uses licensed stock media from Unsplash and Pexels. “Before” images in the gallery are
          digital simulations derived from the listed photographs and do not depict real customer projects.
        </p>
        <ul className="mt-12 divide-y divide-line border-y border-line">
          {photoCredits.map((c) => (
            <li key={c.href} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-semibold text-charcoal">{c.use}</span>
              <a href={c.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-moss hover:text-forest">
                {c.author} · {c.source} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
