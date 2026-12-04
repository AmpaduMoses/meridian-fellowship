/** Glitch context, constants and hooks. The provider lives in GlitchContext.tsx. */
import { createContext, useContext, useEffect } from 'react'
import type { RefObject } from 'react'
import { safeSession } from '../storage/safeStorage'
import { GLITCH_CATALOGUE } from './scheduler'
import type { GlitchId } from './scheduler'

export const GLITCHES_PLAYED_KEY = 'meridian.glitchesPlayed'
export const POLL_INTERVAL_MS = 250
export const VISIBILITY_THRESHOLD = 0.6
export const DWELL_MS = 2000
/** How long each glitch stays on screen: one change in and one out (no flicker). */
export const GLITCH_DURATION_MS: Readonly<Record<GlitchId, number>> = {
  // The hero's dark congregation is a little shorter.
  'congregation-flash': 1500,
  'nav-flash': 2000,
  'lived-devil': 2000,
  'aged-flicker': 2000,
  'red-eyes-flash': 2000,
  'logo-flip': 2000,
}

export interface GlitchValue {
  /** The glitch currently live, or null. */
  active: GlitchId | null
  /** True while the logo should render upside down. */
  logoFlipped: boolean
}

export interface GlitchInternal extends GlitchValue {
  markQualified: (id: GlitchId) => void
  unmark: (id: GlitchId) => void
  setOverlayOpen: (open: boolean) => void
}

const IDLE: GlitchInternal = {
  active: null,
  logoFlipped: false,
  markQualified: () => undefined,
  unmark: () => undefined,
  setOverlayOpen: () => undefined,
}

export const GlitchCtx = createContext<GlitchInternal>(IDLE)

export function readPlayed(): Set<GlitchId> {
  const played = new Set<GlitchId>()
  try {
    const parsed: unknown = JSON.parse(safeSession.get(GLITCHES_PLAYED_KEY) ?? '[]')
    if (Array.isArray(parsed)) {
      for (const item of parsed) {
        const id = GLITCH_CATALOGUE.find((g) => g === item)
        if (id) played.add(id)
      }
    }
  } catch {
    /* corrupt value: start clean */
  }
  return played
}

export function writePlayed(played: ReadonlySet<GlitchId>): void {
  safeSession.set(GLITCHES_PLAYED_KEY, JSON.stringify([...played]))
}

export function useGlitch(): GlitchValue {
  const { active, logoFlipped } = useContext(GlitchCtx)
  return { active, logoFlipped }
}

/** Registers an element: it qualifies once 60% visible for 2s, and drops out when it leaves the screen. */
export function useGlitchTarget(id: GlitchId, elementRef: RefObject<Element | null>): void {
  const { markQualified, unmark } = useContext(GlitchCtx)

  useEffect(() => {
    const element = elementRef.current
    if (!element || typeof IntersectionObserver === 'undefined') return undefined

    let dwell: ReturnType<typeof setTimeout> | undefined
    const clear = (): void => {
      if (dwell !== undefined) clearTimeout(dwell)
      dwell = undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1]
        if (!entry) return
        if (entry.isIntersecting && entry.intersectionRatio >= VISIBILITY_THRESHOLD) {
          if (dwell === undefined) {
            dwell = setTimeout(() => {
              dwell = undefined
              markQualified(id)
            }, DWELL_MS)
          }
        } else {
          clear()
          unmark(id)
        }
      },
      { threshold: VISIBILITY_THRESHOLD },
    )
    observer.observe(element)
    return () => {
      clear()
      observer.disconnect()
      unmark(id)
    }
  }, [id, elementRef, markQualified, unmark])
}

/** Tells the controller an overlay is open while `open` is true. */
export function useGlitchOverlay(open: boolean): void {
  const { setOverlayOpen } = useContext(GlitchCtx)
  useEffect(() => {
    if (!open) return undefined
    setOverlayOpen(true)
    return () => setOverlayOpen(false)
  }, [open, setOverlayOpen])
}

