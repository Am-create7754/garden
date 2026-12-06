import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { scrollToId } from '../lib/scroll.js'

const EstimateContext = createContext(null)

/**
 * Lets any section (services, map, hero chips…) send the visitor to the
 * estimate form with a service or area pre-selected, and lets the
 * services explorer be driven from elsewhere (hero chips, footer).
 */
export function EstimateProvider({ children }) {
  const [prefill, setPrefill] = useState({ service: null, area: null, nonce: 0 })
  const [activeService, setActiveService] = useState(null)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const goTo = useCallback(
    (id) => {
      if (pathname !== '/') {
        navigate(`/#${id}`)
        return
      }
      scrollToId(id)
      history.replaceState(null, '', `#${id}`)
    },
    [navigate, pathname],
  )

  const requestEstimate = useCallback(
    ({ service = null, area = null } = {}) => {
      setPrefill((p) => ({ service, area, nonce: p.nonce + 1 }))
      goTo('estimate')
    },
    [goTo],
  )

  const showService = useCallback(
    (id) => {
      setActiveService({ id, nonce: Date.now() })
      goTo('services')
    },
    [goTo],
  )

  const value = useMemo(
    () => ({ prefill, requestEstimate, activeService, showService, goTo }),
    [prefill, requestEstimate, activeService, showService, goTo],
  )
  return <EstimateContext.Provider value={value}>{children}</EstimateContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useEstimate() {
  const ctx = useContext(EstimateContext)
  if (!ctx) throw new Error('useEstimate must be used inside EstimateProvider')
  return ctx
}
