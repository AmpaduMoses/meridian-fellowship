import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Opens every new page at the top. Links to a section (/#about) are left
 * alone, so the homepage can still scroll to that section itself.
 */
export function ScrollToTop(): null {
  const { pathname, hash } = useLocation()

  useLayoutEffect(() => {
    if (hash) return
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
