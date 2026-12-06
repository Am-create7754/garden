import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import TrustBar from '../components/TrustBar.jsx'
import Services from '../components/Services.jsx'
import BeforeAfter from '../components/BeforeAfter.jsx'
import WhyChooseUs from '../components/WhyChooseUs.jsx'
import Process from '../components/Process.jsx'
import ServiceAreas from '../components/ServiceAreas.jsx'
import Testimonials from '../components/Testimonials.jsx'
import EstimateForm from '../components/EstimateForm.jsx'
import PhotoCTA from '../components/PhotoCTA.jsx'
import { scrollToId } from '../lib/scroll.js'

export default function Home() {
  const { hash } = useLocation()

  // Arriving from another route with a #section (e.g. /credits → /#services)
  useEffect(() => {
    if (!hash) return
    const id = requestAnimationFrame(() => scrollToId(hash.slice(1), { instant: true }))
    return () => cancelAnimationFrame(id)
    // Only on first arrival; in-page navigation scrolls itself.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <Hero />
      <TrustBar />
      <Services />
      <BeforeAfter />
      <WhyChooseUs />
      <Process />
      <ServiceAreas />
      <Testimonials />
      <EstimateForm />
      <PhotoCTA />
    </>
  )
}
