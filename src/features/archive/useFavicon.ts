import { useEffect } from 'react'

export const ANTIMERIDIAN_FAVICON = '/favicon-antimeridian.svg'

/** Swaps the tab icon while mounted and restores the previous one on unmount. */
export function useFavicon(href: string = ANTIMERIDIAN_FAVICON): void {
  useEffect(() => {
    let link = document.head.querySelector<HTMLLinkElement>("link[rel~='icon']")
    let created = false
    if (!link) {
      link = document.createElement('link')
      link.rel = 'icon'
      link.type = 'image/svg+xml'
      document.head.appendChild(link)
      created = true
    }
    const previousHref = link.getAttribute('href')
    const previousType = link.getAttribute('type')
    link.setAttribute('href', href)
    link.setAttribute('type', 'image/svg+xml')
    const el = link
    return () => {
      if (created) {
        el.remove()
        return
      }
      if (previousHref === null) el.removeAttribute('href')
      else el.setAttribute('href', previousHref)
      if (previousType === null) el.removeAttribute('type')
      else el.setAttribute('type', previousType)
    }
  }, [href])
}
