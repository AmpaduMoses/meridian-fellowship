import { safeSession } from '../storage/safeStorage'

/**
 * Session progress flags for the way out. Stored through safeSession
 * (sessionStorage with an in-memory fallback); nothing is sent anywhere.
 */
export type ProgressFlag = 'trialWon' | 'mirrorPassed' | 'riteDone'

const PREFIX = 'meridian.progress.'

export function setProgress(flag: ProgressFlag): void {
  safeSession.set(PREFIX + flag, '1')
}

/** Clears one flag (an ending replaces the other one). */
export function removeProgress(flag: ProgressFlag): void {
  safeSession.remove(PREFIX + flag)
}

export function hasProgress(flag: ProgressFlag): boolean {
  return safeSession.get(PREFIX + flag) === '1'
}

/** Test helper: clears every flag. */
export function clearProgress(): void {
  const flags: ProgressFlag[] = ['trialWon', 'mirrorPassed', 'riteDone']
  flags.forEach((f) => safeSession.remove(PREFIX + f))
}
