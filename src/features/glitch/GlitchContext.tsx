/**
 * GlitchProvider: the one place that owns glitch timing. A single polling
 * interval asks the pure scheduler what (if anything) to fire. Targets register
 * through useGlitchTarget (glitchCore.ts), which tracks 60% visibility held for 2s.
 * Nothing here is ever sent anywhere.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactElement, ReactNode } from 'react'
import { useReducedMotion } from 'framer-motion'
import { isJoined } from '../registration/storage'
import { GLITCH_CATALOGUE, nextEvent } from './scheduler'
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
    if (GLITCH_CATALOGUE.every((id) => played.has(id))) return undefined

    let clearTimer: ReturnType<typeof setTimeout> | undefined
    const stop = (): void => {
      window.clearInterval(interval)
    }

    const tick = (): void => {
      const state = stateRef.current
      if (!state) return
      if (
        document.visibilityState === 'hidden' ||
        overlays.current > 0 ||
        reduceRef.current ||
        isJoined()
      ) {
        return
      }
      const targets: QualifiedTarget[] = [...qualified.current].map(([id, qualifiedAt]) => ({
        id,
        qualifiedAt,
      }))
      const { event, nextState } = nextEvent(state, performance.now(), targets)
      if (!event) return
      stateRef.current = nextState
      qualified.current.delete(event)
      writePlayed(nextState.played)
      setActive(event)
      clearTimer = setTimeout(() => setActive(null), GLITCH_DURATION_MS[event])
      if (GLITCH_CATALOGUE.every((id) => nextState.played.has(id))) stop()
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
