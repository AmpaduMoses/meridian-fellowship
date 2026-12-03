/** Element id of the stained-glass window on the archive home page. */
export const WINDOW_ID = 'stained-glass-window'

/** Scrolls the stained-glass window into view; instant when reduced motion is set. */
export function scrollToWindow(): void {
  const el = document.getElementById(WINDOW_ID)
  if (!el || typeof el.scrollIntoView !== 'function') return
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' })
}
