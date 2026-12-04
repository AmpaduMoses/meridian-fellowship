/** Fullscreen API helpers shared by the toggle. Every call fails silently. */

type FsElement = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void }
type FsDocument = Document & {
  webkitFullscreenElement?: Element | null
  webkitExitFullscreen?: () => Promise<void> | void
}

/** True where the page itself can go full screen (not on iPhone Safari, for example). */
export function canGoFullscreen(): boolean {
  if (typeof document === 'undefined') return false
  const el = document.documentElement as FsElement
  return typeof el.requestFullscreen === 'function' || typeof el.webkitRequestFullscreen === 'function'
}

/** True while the page is in Fullscreen API full screen. */
export function inFullscreen(): boolean {
  if (typeof document === 'undefined') return false
  const doc = document as FsDocument
  return Boolean(doc.fullscreenElement || doc.webkitFullscreenElement)
}

function quiet(result: unknown): void {
  if (result && typeof (result as Promise<void>).catch === 'function') {
    ;(result as Promise<void>).catch(() => undefined)
  }
}

/** Enters full screen, or leaves it if already in. */
export function toggleFullscreen(): void {
  try {
    const doc = document as FsDocument
    if (inFullscreen()) {
      quiet(doc.exitFullscreen ? doc.exitFullscreen() : doc.webkitExitFullscreen?.())
      return
    }
    const el = document.documentElement as FsElement
    quiet(el.requestFullscreen ? el.requestFullscreen() : el.webkitRequestFullscreen?.())
  } catch {
    /* some browsers refuse: nothing to do */
  }
}
