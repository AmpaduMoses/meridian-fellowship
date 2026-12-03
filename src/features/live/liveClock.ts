import { isLiveWindow } from './liveWindow'

/** Re-evaluation interval. Must stay at or under 60 000 ms. */
export const LIVE_TICK_MS = 30_000

const listeners = new Set<() => void>()
let timerId: ReturnType<typeof setInterval> | undefined
let current: boolean = isLiveWindow(new Date())

function tick(): void {
  const next = isLiveWindow(new Date())
  if (next !== current) {
    current = next
    listeners.forEach((listener) => listener())
  }
}

/** Subscribes to live-window changes. One shared timer runs while any subscriber exists. */
export function subscribeLive(listener: () => void): () => void {
  listeners.add(listener)
  if (timerId === undefined) {
    // Re-sync on first subscriber in case the value went stale while idle.
    current = isLiveWindow(new Date())
    timerId = setInterval(tick, LIVE_TICK_MS)
  }
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0 && timerId !== undefined) {
      clearInterval(timerId)
      timerId = undefined
    }
  }
}

export function getLiveSnapshot(): boolean {
  // With no subscriber the cached value may be stale, so read the clock.
  return timerId === undefined ? isLiveWindow(new Date()) : current
}

export function getLiveServerSnapshot(): boolean {
  return false
}
