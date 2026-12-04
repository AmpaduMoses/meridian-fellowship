import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

import { titleForPath } from './titles'

/**
 * Keeps the browser tab title fixed to the side the visitor is on. Any other
 * code that changes document.title (page titles, tab tricks) is put back at once.
 */
export function TitleLock(): null {
  const { pathname } = useLocation()

  useEffect(() => {
    const wanted = titleForPath(pathname)
    const apply = (): void => {
      if (document.title !== wanted) document.title = wanted
    }
    apply()
    const observer = new MutationObserver(apply)
    observer.observe(document.head, { childList: true, characterData: true, subtree: true })
    return () => observer.disconnect()
  }, [pathname])

  return null
}
