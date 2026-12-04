import { useCallback, useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { fullscreenHintContent as copy } from '../../content/fullscreenHint'
import { safeSession } from '../../features/storage/safeStorage'
import './FullscreenHint.css'

type FsElement = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void }
type FsDocument = Document & { webkitFullscreenElement?: Element | null }

function canRequest(): boolean {
  const el = document.documentElement as FsElement
  return typeof el.requestFullscreen === 'function' || typeof el.webkitRequestFullscreen === 'function'
}

/** True for the Fullscreen API and for browser full screen (F11 / Control+Cmd+F). */
function isFullscreen(): boolean {
  const doc = document as FsDocument
  if (doc.fullscreenElement || doc.webkitFullscreenElement) return true
  if (window.matchMedia?.('(display-mode: fullscreen)').matches) return true
  // Browser full screen (F11): the window fills the screen and has no toolbar above the page.
  // Uses the window's outer size, so a zoomed-out page is not mistaken for full screen.
  const fillsScreen =
    window.outerWidth >= window.screen.width - 1 && window.outerHeight >= window.screen.height - 1
  const noToolbar = window.outerHeight - window.innerHeight < 4
  return fillsScreen && noToolbar
}

function isMac(): boolean {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } }
  const platform = nav.userAgentData?.platform ?? nav.platform ?? ''
  return /mac/i.test(platform)
}

function isTouchOnly(): boolean {
  return window.matchMedia?.('(pointer: coarse)').matches === true &&
    window.matchMedia?.('(hover: none)').matches === true
}

/**
 * A small, dismissible note suggesting full screen. Shown once per visit, only
 * where the browser can go full screen, and never when it already is.
 */
export function FullscreenHint() {
  const [visible, setVisible] = useState(false)

  const close = useCallback(() => {
    safeSession.set(copy.storageKey, copy.dismissedValue)
    setVisible(false)
  }, [])

  useEffect(() => {
    if (safeSession.get(copy.storageKey) === copy.dismissedValue) return undefined
    if (!canRequest()) return undefined
    const timer = window.setTimeout(() => {
      if (!isFullscreen()) setVisible(true)
    }, copy.delayMs)
    // Going full screen any way (button, F11, Control+Cmd+F) hides the note for this visit.
    const onChange = (): void => {
      if (isFullscreen()) {
        safeSession.set(copy.storageKey, copy.dismissedValue)
        setVisible(false)
      }
    }
    window.addEventListener('resize', onChange)
    document.addEventListener('fullscreenchange', onChange)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('resize', onChange)
      document.removeEventListener('fullscreenchange', onChange)
    }
  }, [])

  const goFullscreen = (): void => {
    const el = document.documentElement as FsElement
    try {
      const result = el.requestFullscreen ? el.requestFullscreen() : el.webkitRequestFullscreen?.()
      if (result && typeof result.catch === 'function') result.catch(() => undefined)
    } catch {
      // Some browsers refuse; the key hint still works.
    }
    close()
  }

  if (!visible) return null

  const keyHint = isTouchOnly() ? null : isMac() ? copy.keyHint.mac : copy.keyHint.other

  return (
    <aside className="fullscreen-hint" role="region" aria-label={copy.regionLabel}>
      <button type="button" className="fullscreen-hint__close" onClick={close} aria-label={copy.closeLabel}>
        <X size={16} aria-hidden="true" />
      </button>
      <p className="fullscreen-hint__heading">{copy.heading}</p>
      <button type="button" className="fullscreen-hint__button" onClick={goFullscreen}>
        {copy.button}
      </button>
      {keyHint && <p className="fullscreen-hint__keys">{keyHint}</p>}
    </aside>
  )
}

export default FullscreenHint
