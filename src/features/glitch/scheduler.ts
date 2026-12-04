/**
 * Pure glitch scheduler. No DOM, no timers, no randomness.
 * Selection is deterministic: the earliest-qualified, not-yet-played target wins.
 */

export type GlitchId =
  | 'congregation-flash'
  | 'nav-flash'
  | 'lived-devil'
  | 'aged-flicker'
  | 'red-eyes-flash'
  | 'logo-flip'

export const GLITCH_CATALOGUE: readonly GlitchId[] = [
  'congregation-flash',
  'nav-flash',
  'lived-devil',
  'aged-flicker',
  'red-eyes-flash',
  'logo-flip',
]

/** No event may fire before this many ms after page load. */
export const START_FLOOR_MS = 20000
/** Minimum gap between any two events. */
export const GLITCH_SPACING_MS = 12000

export interface SchedulerState {
  /** Ids already played this visit. */
  played: ReadonlySet<GlitchId>
  /** ms since page load when the next event may fire (the 12s floor). */
  nextEligibleAt: number
}

/** A target is qualified once it has satisfied the visibility and dwell rules. */
export interface QualifiedTarget {
  id: GlitchId
  /** ms since page load at which this target first became qualified. */
  qualifiedAt: number
}

export function nextEvent(
  state: SchedulerState,
  elapsedMs: number,
  qualifiedTargets: readonly QualifiedTarget[],
): { event: GlitchId | null; nextState: SchedulerState } {
  const none = { event: null, nextState: state }

  if (GLITCH_CATALOGUE.every((id) => state.played.has(id))) return none
  if (elapsedMs < START_FLOOR_MS || elapsedMs < state.nextEligibleAt) return none

  let best: QualifiedTarget | null = null
  for (const target of qualifiedTargets) {
    if (state.played.has(target.id)) continue
    if (!GLITCH_CATALOGUE.includes(target.id)) continue
    if (
      best === null ||
      target.qualifiedAt < best.qualifiedAt ||
      (target.qualifiedAt === best.qualifiedAt &&
        GLITCH_CATALOGUE.indexOf(target.id) < GLITCH_CATALOGUE.indexOf(best.id))
    ) {
      best = target
    }
  }
  if (best === null) return none

  const played = new Set(state.played)
  played.add(best.id)
  return {
    event: best.id,
    nextState: { played, nextEligibleAt: elapsedMs + GLITCH_SPACING_MS },
  }
}
