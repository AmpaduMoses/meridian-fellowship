import { useSyncExternalStore } from 'react'
import { getLiveServerSnapshot, getLiveSnapshot, subscribeLive } from './liveClock'

/** True while local time is inside the live window. All consumers share one timer. */
export function useLive(): boolean {
  return useSyncExternalStore(subscribeLive, getLiveSnapshot, getLiveServerSnapshot)
}
