import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import type { PanelId } from '../archive/rules/shatteredWindow'
import { isBound } from '../registration/storage'
import { wasMailRead } from '../newsletter/subscriber'
import { buildMarthaLog, darkSideLogs, lightSideLogs } from './consoleLayer'
import type { ConsoleCall } from './consoleLayer'

declare global {
  interface Window {
    martha?: () => undefined
  }
}

const NO_SHARDS: ReadonlySet<PanelId> = new Set()

function emit(call: ConsoleCall): void {
  console.log('%c' + call.text, call.style)
}

/**
 * Console layer (Requirement 4). Logs once per page load (keyed on pathname), with
 * the delayed line on a timer. On the dark side it also defines `window.martha`,
 * removed on unmount. Uses `console.log` only. `found` is the recovered shards
 * (pass `useShards().found` on the Archive); it is read at call time, so a new shard
 * does not re-log.
 */
export function useConsoleLayer(side: 'light' | 'dark', found: ReadonlySet<PanelId> = NO_SHARDS): void {
  const { pathname } = useLocation()
  const foundRef = useRef(found)
  useEffect(() => {
    foundRef.current = found
  }, [found])

  useEffect(() => {
    const calls = side === 'light' ? lightSideLogs() : darkSideLogs(isBound())
    const timers: number[] = []
    for (const call of calls) {
      if (call.delayMs && call.delayMs > 0) {
        timers.push(window.setTimeout(() => emit(call), call.delayMs))
      } else {
        emit(call)
      }
    }
    return () => timers.forEach((id) => window.clearTimeout(id))
  }, [side, pathname])

  useEffect(() => {
    if (side !== 'dark') return
    const martha = (): undefined => {
      console.log(buildMarthaLog(foundRef.current, isBound(), wasMailRead()))
      return undefined
    }
    window.martha = martha
    return () => {
      if (window.martha === martha) delete window.martha
    }
  }, [side])
}
