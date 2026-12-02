/** The four places a hand can touch in the Mirror Room. */
export type Touch = 'forehead' | 'chest' | 'left' | 'right'

/** What a sequence of touches leads to. */
export type RiteOutcome = 'daylight' | 'kept' | 'nothing' | 'unfinished'

/** The true sign of the cross, as Martha's notebook gives it. */
export const TRUE_SIGN: readonly Touch[] = ['forehead', 'chest', 'left', 'right']

/** The Rite of Departure, as the false notes give it: upside down, chest first. It binds. */
export const RITE_OF_DEPARTURE: readonly Touch[] = ['chest', 'forehead', 'right', 'left']

const same = (a: readonly Touch[], b: readonly Touch[]): boolean =>
  a.length === b.length && a.every((touch, i) => touch === b[i])

/**
 * Maps a sequence of touches to an outcome.
 * Fewer than four touches is "unfinished"; exactly TRUE_SIGN is "daylight";
 * exactly RITE_OF_DEPARTURE is "kept"; any other four is "nothing".
 */
export function riteOutcome(touches: readonly Touch[]): RiteOutcome {
  if (touches.length < 4) return 'unfinished'
  if (same(touches, TRUE_SIGN)) return 'daylight'
  if (same(touches, RITE_OF_DEPARTURE)) return 'kept'
  return 'nothing'
}
