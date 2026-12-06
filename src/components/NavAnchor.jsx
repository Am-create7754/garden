import { useLocation, useNavigate } from 'react-router-dom'
import { scrollToId } from '../lib/scroll.js'
import { BASE } from '../data/businessData.js'

/**
 * Anchor for in-page section links that works from any route:
 * on the home page it smooth-scrolls; elsewhere it routes to "/#section".
 */
export default function NavAnchor({ href, onClick, children, ...rest }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const id = href.replace(/^#/, '')

  const handle = (e) => {
    onClick?.(e)
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return
    e.preventDefault()
    if (pathname !== '/') {
      navigate(id === 'top' ? '/' : `/#${id}`)
      return
    }
    if (id === 'top') {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
      history.replaceState(null, '', BASE)
      return
    }
    scrollToId(id, { focus: true })
    history.replaceState(null, '', `#${id}`)
  }

  return (
    <a href={id === 'top' ? BASE : `${BASE}#${id}`} onClick={handle} {...rest}>
      {children}
    </a>
  )
}
