/**
 * Pure glitch scheduler. No DOM, no timers, no randomness.
 *
 * One glitch every GLITCH_SPACING_MS (3 minutes), the first one START_FLOOR_MS
 * after page load. Only a target that is on screen right now can fire. Each
 * round plays every glitch once (the earliest-seen one first) before any repeats.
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
export const START_FLOOR_MS = 30_000
/** Gap between two events: 3 minutes. */
export const GLITCH_SPACING_MS = 180_000

export interface SchedulerState {
  /** Ids already played in the current round. */
  played: ReadonlySet<GlitchId>
  /** ms since page load when the next event may fire. */
  nextEligibleAt: number
}

/** A target that is on screen now (60% visible, held for 2s). */
export interface QualifiedTarget {
  id: GlitchId
  /** ms since page load at which this target became qualified. */
  qualifiedAt: number
}

function earlier(a: QualifiedTarget, b: QualifiedTarget): boolean {
  return (
    a.qualifiedAt < b.qualifiedAt ||
    (a.qualifiedAt === b.qualifiedAt && GLITCH_CATALOGUE.indexOf(a.id) < GLITCH_CATALOGUE.indexOf(b.id))
  )
}

export function nextEvent(
  state: SchedulerState,
  elapsedMs: number,
  qualifiedTargets: readonly QualifiedTarget[],
): { event: GlitchId | null; nextState: SchedulerState } {
  const none = { event: null, nextState: state }
  if (elapsedMs < START_FLOOR_MS || elapsedMs < state.nextEligibleAt) return none

  const known = qualifiedTargets.filter((t) => GLITCH_CATALOGUE.includes(t.id))
  if (known.length === 0) return none

  // Prefer a glitch not yet seen this round; if every visible one has played, start a new round.
  const fresh = known.filter((t) => !state.played.has(t.id))
  const pool = fresh.length > 0 ? fresh : known
  let best = pool[0] as QualifiedTarget
  for (const target of pool) if (earlier(target, best)) best = target

  const played = new Set(fresh.length > 0 ? state.played : [])
  played.add(best.id)
  if (GLITCH_CATALOGUE.every((id) => played.has(id))) played.clear()
  return {
    event: best.id,
    nextState: { played, nextEligibleAt: elapsedMs + GLITCH_SPACING_MS },
  }
}
