import { useEffect, useState } from 'react'
import { MessageSquareText, Phone } from 'lucide-react'
import { business, smsHref, telHref } from '../data/businessData.js'
import { useEstimate } from '../context/EstimateContext.jsx'

/** Thumb-reach conversion bar for phones; hides while the form is on screen. */
export default function MobileActionBar() {
  const { requestEstimate } = useEstimate()
  const [show, setShow] = useState(false)
  const [formVisible, setFormVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 320)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    let obs
    const t = setTimeout(() => {
      const form = document.getElementById('estimate')
      if (!form) return
      obs = new IntersectionObserver(([e]) => setFormVisible(e.isIntersecting), { threshold: 0.15 })
      obs.observe(form)
    }, 300)
    return () => {
      window.removeEventListener('scroll', onScroll)
      clearTimeout(t)
      obs?.disconnect()
    }
  }, [])

  const visible = show && !formVisible
  return (
    <div
      className={`on-dark fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-forest-ink/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-lg transition-transform duration-500 lg:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
      aria-hidden={!visible}
      inert={!visible ? true : undefined}
    >
      <div className="grid grid-cols-[auto_auto_1fr] gap-2">
        <a href={telHref} aria-label={`Call ${business.phone.display}`} className="grid h-12 w-12 place-items-center rounded-[3px] border border-white/20 text-white">
          <Phone className="h-5 w-5" aria-hidden="true" />
        </a>
        <a href={smsHref(business.sms.photoMessage)} aria-label="Text us a photo" className="grid h-12 w-12 place-items-center rounded-[3px] border border-white/20 text-white">
          <MessageSquareText className="h-5 w-5" aria-hidden="true" />
        </a>
        <button type="button" onClick={() => requestEstimate()} className="btn-lime min-h-12 px-3">
          Free estimate
        </button>
      </div>
    </div>
  )
}
