/** Smoothly scrolls to an element id, respecting reduced-motion preferences. */
export function scrollToId(id, { focus = false, instant = false } = {}) {
  const el = document.getElementById(id.replace(/^#/, ''))
  if (!el) return false
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce || instant ? 'instant' : 'smooth', block: 'start' })
  if (focus) {
    const target = el.matches('h1,h2,h3,[tabindex]') ? el : el.querySelector('h2, h1') || el
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
  }
  return true
}
