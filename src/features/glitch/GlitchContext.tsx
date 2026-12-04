/**
 * GlitchProvider: the one place that owns glitch timing. A single polling
 * interval asks the pure scheduler what (if anything) to fire. Targets register
 * through useGlitchTarget (glitchCore.ts), which tracks 60% visibility held for 2s.
 * Nothing here is ever sent anywhere.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactElement, ReactNode } from 'react'
import { useReducedMotion } from 'framer-motion'
import { START_FLOOR_MS, nextEvent } from './scheduler'
import type { GlitchId, QualifiedTarget, SchedulerState } from './scheduler'
import {
  GLITCH_DURATION_MS,
  GlitchCtx,
  POLL_INTERVAL_MS,
  readPlayed,
  useGlitchOverlay,
  writePlayed,
} from './glitchCore'
import type { GlitchInternal } from './glitchCore'
import './glitch.css'

/** The homepage path. Every arrival here restarts the 30-second settle. */
const HOME_PATH = '/'

export function GlitchProvider({ children }: { children: ReactNode }): ReactElement {
  const [active, setActive] = useState<GlitchId | null>(null)
  const reduceMotion = useReducedMotion() ?? false
  const reduceRef = useRef(reduceMotion)
  useEffect(() => {
    reduceRef.current = reduceMotion
  }, [reduceMotion])

  const qualified = useRef(new Map<GlitchId, number>())
  const overlays = useRef(0)
  const stateRef = useRef<SchedulerState | null>(null)

  const markQualified = useCallback((id: GlitchId) => {
    if (!qualified.current.has(id)) qualified.current.set(id, performance.now())
  }, [])
  const unmark = useCallback((id: GlitchId) => {
    qualified.current.delete(id)
  }, [])
  const setOverlayOpen = useCallback((open: boolean) => {
    overlays.current = Math.max(0, overlays.current + (open ? 1 : -1))
  }, [])

  useEffect(() => {
    const played = readPlayed()
    stateRef.current = { played, nextEligibleAt: 0 }

    // Nothing glitches in the first 30 seconds after each arrival on the
    // homepage (first visit, or back from another page), so the visitor has
    // settled and is really looking before anything changes.
    let lastPath = window.location.pathname
    let arrivedAt = performance.now()

    let clearTimer: ReturnType<typeof setTimeout> | undefined
    const stop = (): void => {
      window.clearInterval(interval)
    }

    const tick = (): void => {
      const state = stateRef.current
      if (!state) return
      const now = performance.now()
      const path = window.location.pathname
      if (path !== lastPath) {
        lastPath = path
        if (path === HOME_PATH) arrivedAt = now
      }
      if (now - arrivedAt < START_FLOOR_MS) return
      if (
        document.visibilityState === 'hidden' ||
        overlays.current > 0 ||
        reduceRef.current
      ) {
        return
      }
      const targets: QualifiedTarget[] = [...qualified.current].map(([id, qualifiedAt]) => ({
        id,
        qualifiedAt,
      }))
      const { event, nextState } = nextEvent(state, now, targets)
      if (!event) return
      stateRef.current = nextState
      writePlayed(nextState.played)
      setActive(event)
      clearTimer = setTimeout(() => setActive(null), GLITCH_DURATION_MS[event])
    }

    const interval = window.setInterval(tick, POLL_INTERVAL_MS)
    return () => {
      stop()
      if (clearTimer) clearTimeout(clearTimer)
    }
  }, [])

  const value = useMemo<GlitchInternal>(
    () => ({
      active,
      logoFlipped: active === 'logo-flip',
      markQualified,
      unmark,
      setOverlayOpen,
    }),
    [active, markQualified, unmark, setOverlayOpen],
  )

  return <GlitchCtx.Provider value={value}>{children}</GlitchCtx.Provider>
}

/** Suspends glitches while mounted (used by the Join_Flow). */
export function GlitchSuspend(): null {
  useGlitchOverlay(true)
  return null
}
