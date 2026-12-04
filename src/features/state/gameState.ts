/**
 * Keeps the saved game state consistent, and resets it.
 *
 * Every step needs the one before it:
 *   1. Member (joined)          - needed for anything in the archive
 *   2. Shards found             - needs 1
 *   3. Window whole (6 shards)  - opens the Way Out and its games
 *   4. A game won (trialWon)    - needs 3
 *   5. Mirror passed            - needs 4
 *   R. Rite done (riteDone)     - needs 1 (the rite binds anyone who performs it)
 *   B. Kept (bound)             - needs R
 * Kept and Mirror passed never stand together: the latest ending replaces the other.
 * Judge mode (?demo=1) is allowed into the archive without joining and past
 * the window. Everything lives in this tab's sessionStorage; nothing is sent anywhere.
 */
import { PANEL_IDS } from '../archive/rules/shatteredWindow'

export const PREFIX = 'meridian.'
export const RESET_PARAM = 'reset'

const KEY = {
  fullName: 'meridian.fullName',
  playerName: 'meridian.playerName',
  judge: 'meridian.demo',
  shards: 'meridian.shards',
  bound: 'meridian.bound',
  trialWon: 'meridian.progress.trialWon',
  mirrorPassed: 'meridian.progress.mirrorPassed',
  riteDone: 'meridian.progress.riteDone',
} as const

/** Archive state that only a member (or a judge) may hold. */
const MEMBER_ONLY_KEYS: readonly string[] = [
  KEY.shards,
  KEY.bound,
  KEY.trialWon,
  KEY.mirrorPassed,
  KEY.riteDone,
  'meridian.answers',
  'meridian.joinedAt',
  'meridian.marthaClues',
  'meridian.marthaBriefSeen',
  'meridian.mailShown',
  'meridian.failNoteClosed',
  'meridian.archive.contentNote',
]
const MEMBER_ONLY_PREFIXES: readonly string[] = ['meridian.spoken.']

/** The only choice that survives "Start over": sound muted. Everything else starts fresh. */
export const KEEP_ON_RESET: readonly string[] = ['meridian.muted']

/**
 * Also kept when the player escapes (Daylight, "To morning"): the same visitor
 * in the same visit, so judge mode stays on and notices already answered stay
 * answered. Only the run itself (name, answers, progress) is forgotten.
 */
export const KEEP_ON_ESCAPE: readonly string[] = [
  ...KEEP_ON_RESET,
  'meridian.demo',
  'meridian.cookies',
  'meridian.cookiesDismissed',
  'meridian.fullscreenHint',
]

export type Snapshot = Readonly<Record<string, string | undefined>>

function present(value: string | undefined): boolean {
  return (value ?? '').trim() !== ''
}

/** True when the stored shard list holds all six panels. Malformed data counts as none. */
export function windowRestored(raw: string | undefined): boolean {
  if (!present(raw)) return false
  try {
    const parsed: unknown = JSON.parse(raw as string)
    if (!Array.isArray(parsed)) return false
    return PANEL_IDS.every((id) => parsed.includes(id))
  } catch {
    return false
  }
}

/**
 * Pure: the keys that break the rules above and must be removed. Removing them
 * leaves a state that passes every rule (running it again returns nothing).
 */
export function staleKeys(s: Snapshot): string[] {
  const out = new Set<string>()
  const judge = s[KEY.judge] === '1'
  const member = present(s[KEY.fullName]) || present(s[KEY.playerName])

  if (!member && !judge) {
    for (const key of Object.keys(s)) {
      if (MEMBER_ONLY_KEYS.includes(key) || MEMBER_ONLY_PREFIXES.some((p) => key.startsWith(p))) {
        out.add(key)
      }
    }
    return [...out]
  }

  const restored = judge || windowRestored(s[KEY.shards])
  let trialWon = s[KEY.trialWon] === '1'
  let mirrorPassed = s[KEY.mirrorPassed] === '1'
  const riteDone = s[KEY.riteDone] === '1'
  let bound = s[KEY.bound] === 'true'

  if (trialWon && !restored) {
    out.add(KEY.trialWon)
    trialWon = false
  }
  if (mirrorPassed && !trialWon) {
    out.add(KEY.mirrorPassed)
    mirrorPassed = false
  }
  if (bound && !riteDone) {
    out.add(KEY.bound)
    bound = false
  }
  if (bound && mirrorPassed) out.add(KEY.mirrorPassed)
  return [...out]
}

function storage(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.sessionStorage
  } catch {
    return null
  }
}

function meridianKeys(store: Storage): string[] {
  const keys: string[] = []
  for (let i = 0; i < store.length; i++) {
    const key = store.key(i)
    if (key !== null && key.startsWith(PREFIX)) keys.push(key)
  }
  return keys
}

/** Removes whatever breaks the rules. Safe to call often; never throws. */
export function applyGameRules(): void {
  const store = storage()
  if (!store) return
  try {
    const snapshot: Record<string, string> = {}
    for (const key of meridianKeys(store)) snapshot[key] = store.getItem(key) ?? ''
    for (const key of staleKeys(snapshot)) store.removeItem(key)
  } catch {
    /* storage unavailable: nothing to fix */
  }
}

/** Forgets the player, all progress and every notice choice. Keeps only the sound mute (or `keep`). */
export function clearGameState(keep: readonly string[] = KEEP_ON_RESET): void {
  const store = storage()
  if (!store) return
  try {
    for (const key of meridianKeys(store)) {
      if (!keep.includes(key)) store.removeItem(key)
    }
  } catch {
    /* storage unavailable: a reload starts fresh anyway */
  }
}

/**
 * The escape ending is over: you got out, so the church no longer knows you.
 * Forgets the run but keeps judge mode, sound and answered notices.
 */
export function endRunAfterEscape(): void {
  clearGameState(KEEP_ON_ESCAPE)
}

/** Handles /?reset=1 before the app renders: clears the state and drops the parameter. */
export function handleResetParam(): void {
  if (typeof window === 'undefined') return
  try {
    const url = new URL(window.location.href)
    if (url.searchParams.get(RESET_PARAM) !== '1') return
    clearGameState()
    window.history.replaceState(null, '', '/')
  } catch {
    /* ignore */
  }
}

/** "Start over": clear, then reload on the church homepage so every screen starts fresh. */
export function startOver(): void {
  clearGameState()
  try {
    window.location.assign('/')
  } catch {
    /* ignore */
  }
}
