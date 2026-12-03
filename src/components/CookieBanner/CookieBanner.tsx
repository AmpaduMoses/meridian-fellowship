import { useLayoutEffect, useRef, useState } from 'react'
import { cookiesContent } from '../../content/cookies'
import { safeSession } from '../../features/storage/safeStorage'
import './CookieBanner.css'

const HEIGHT_VAR = '--cookie-banner-height'

export function CookieBanner() {
  const [accepted, setAccepted] = useState<boolean>(
    () => safeSession.get(cookiesContent.storageKey) === cookiesContent.acceptedValue,
  )
  const ref = useRef<HTMLDivElement>(null)

  // Publish the banner height on <body> so the page can pad its bottom edge.
  useLayoutEffect(() => {
    const el = ref.current
    if (accepted || !el) return
    const body = document.body
    const update = () => body.style.setProperty(HEIGHT_VAR, `${el.offsetHeight}px`)
    update()
    let observer: ResizeObserver | undefined
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(update)
      observer.observe(el)
    }
    return () => {
      observer?.disconnect()
      body.style.removeProperty(HEIGHT_VAR)
    }
  }, [accepted])

  if (accepted) return null

  const accept = () => {
    safeSession.set(cookiesContent.storageKey, cookiesContent.acceptedValue)
    setAccepted(true)
  }

  return (
    <div ref={ref} className="cookie-banner" role="region" aria-label={cookiesContent.regionLabel}>
      <p className="cookie-banner__text">{cookiesContent.text}</p>
      <button type="button" className="cookie-banner__accept" onClick={accept}>
        {cookiesContent.acceptLabel}
      </button>
      <button
        type="button"
        className="cookie-banner__close"
        aria-label={cookiesContent.closeLabel}
        onClick={accept}
      >
        <span aria-hidden="true">×</span>
      </button>
    </div>
  )
}

export default CookieBanner
