import { useSyncExternalStore } from 'react'

/** Re-evaluation interval. Must stay at or under 60 000 ms (Requirement 5.4). */
export const MIDNIGHT_TICK_MS = 30_000

/** True from 00:00 through 02:59 local time, false otherwise. */
export function isMidnightWindow(now: Date): boolean {
  return now.getHours() < 3
}

const listeners = new Set<() => void>()
let timerId: ReturnType<typeof setInterval> | undefined
let current: boolean = isMidnightWindow(new Date())

function tick(): void {
  const next = isMidnightWindow(new Date())
  if (next !== current) {
    current = next
    listeners.forEach((listener) => listener())
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  if (timerId === undefined) {
    // Re-sync on first subscriber in case the value went stale while idle.
    current = isMidnightWindow(new Date())
    timerId = setInterval(tick, MIDNIGHT_TICK_MS)
  }
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0 && timerId !== undefined) {
      clearInterval(timerId)
      timerId = undefined
    }
  }
}

function getSnapshot(): boolean {
  // With no subscriber the cached value may be stale, so read the clock.
  return timerId === undefined ? isMidnightWindow(new Date()) : current
}

function getServerSnapshot(): boolean {
  return false
}

/** True while local time is inside Midnight_Mode. All consumers share one timer. */
export function useMidnightMode(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
