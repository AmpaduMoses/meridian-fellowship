/** Martha's page: a clue level unlocks the next one after 60 seconds. */

export type ClueLevel = 1 | 2 | 3

export interface ClueState {
  level: ClueLevel
  /** Timestamp (ms) at which the current level was first shown. */
  levelShownAt: number
}

export const CLUE_DELAY_MS = 60_000

/** True when the next clue can be revealed: under level 3 and 60 s have passed. */
export function nextClueEnabled(state: ClueState, now: number): boolean {
  return state.level < 3 && now - state.levelShownAt >= CLUE_DELAY_MS
}

/** Moves to the next level and restarts the timer. Returns the state unchanged if not enabled. */
export function advanceClue(state: ClueState, now: number): ClueState {
  if (!nextClueEnabled(state, now)) return state
  const level: ClueLevel = state.level === 1 ? 2 : 3
  return { level, levelShownAt: now }
}
