import { joinHooksContent } from './joinHooks'

export const memberCounterContent = {
  /** Count shown first by the in-view roll, before it ticks up to baseCount. */
  preRollCount: 114202,
  /** Delay in view before the roll fires. */
  rollDelayMs: 12000,
  /** Note shown briefly when the roll fires. */
  rollNote: joinHooksContent.rollNote,
  /** What the counter shows before anyone joins. */
  baseCount: 114203,
  /** What it counts up from when scrolled into view. */
  startCount: 114000,
  /** What it shows once the player has joined. */
  joinedCount: 114204,
  countUpMs: 1500,
  label: 'members welcomed',
  established: 'Est. 6 June 1906',
} as const
