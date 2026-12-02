/**
 * Session progress flags for the way out. sessionStorage only (try/catch);
 * nothing is sent anywhere. Falls back to an in-memory copy if storage fails.
 */
export type ProgressFlag = 'trialWon' | 'mirrorPassed' | 'riteDone'

const PREFIX = 'meridian.progress.'
const memory = new Set<ProgressFlag>()

export function setProgress(flag: ProgressFlag): void {
  memory.add(flag)
  try {
    window.sessionStorage.setItem(PREFIX + flag, '1')
  } catch {
    /* storage unavailable: memory copy is used */
  }
}

export function hasProgress(flag: ProgressFlag): boolean {
  try {
    if (window.sessionStorage.getItem(PREFIX + flag) === '1') return true
  } catch {
    /* fall through to memory */
  }
  return memory.has(flag)
}

/** Test helper: clears every flag. */
export function clearProgress(): void {
  memory.clear()
  const flags: ProgressFlag[] = ['trialWon', 'mirrorPassed', 'riteDone']
  try {
    flags.forEach((f) => window.sessionStorage.removeItem(PREFIX + f))
  } catch {
    /* ignore */
  }
}
