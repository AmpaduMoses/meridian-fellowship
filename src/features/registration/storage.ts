/**
 * Session storage for the join flow. sessionStorage only (try/catch);
 * nothing is ever sent anywhere.
 */
export const PLAYER_NAME_STORAGE_KEY = 'meridian.playerName'
export const FULL_NAME_STORAGE_KEY = 'meridian.fullName'
export const ANSWERS_STORAGE_KEY = 'meridian.answers'
export const JOINED_AT_STORAGE_KEY = 'meridian.joinedAt'
export const BOUND_STORAGE_KEY = 'meridian.bound'

/** Answers by question key. Choice answers hold the option id, Q1 holds the typed name. */
export type SignupAnswers = Readonly<Record<string, string>>

function read(key: string): string | undefined {
  try {
    const raw = window.sessionStorage.getItem(key)
    const value = raw?.trim() ?? ''
    return value.length > 0 ? value : undefined
  } catch {
    return undefined
  }
}

function write(key: string, value: string): void {
  try {
    window.sessionStorage.setItem(key, value)
  } catch {
    /* storage unavailable: nothing is kept */
  }
}

/** The first word of a full name. Empty when the name is blank. */
export function firstNameOf(fullName: string | undefined): string {
  const trimmed = (fullName ?? '').trim()
  if (trimmed === '') return ''
  return trimmed.split(/\s+/)[0] ?? ''
}

export function saveSignup(fullName: string, answers: SignupAnswers, joinedAt: Date = new Date()): void {
  const name = fullName.trim()
  write(FULL_NAME_STORAGE_KEY, name)
  write(PLAYER_NAME_STORAGE_KEY, firstNameOf(name))
  write(ANSWERS_STORAGE_KEY, JSON.stringify(answers))
  write(JOINED_AT_STORAGE_KEY, joinedAt.toISOString())
}

export function readFullName(): string | undefined {
  return read(FULL_NAME_STORAGE_KEY)
}

/** The stored first name, falling back to the first word of the full name. */
export function readFirstName(): string | undefined {
  const stored = read(PLAYER_NAME_STORAGE_KEY)
  if (stored) return stored
  const derived = firstNameOf(readFullName())
  return derived === '' ? undefined : derived
}

export function readAnswers(): SignupAnswers | undefined {
  const raw = read(ANSWERS_STORAGE_KEY)
  if (raw === undefined) return undefined
  try {
    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return undefined
    const out: Record<string, string> = {}
    for (const [key, value] of Object.entries(parsed)) {
      if (typeof value === 'string') out[key] = value
    }
    return out
  } catch {
    return undefined
  }
}

export function readJoinedAt(): Date | undefined {
  const raw = read(JOINED_AT_STORAGE_KEY)
  if (raw === undefined) return undefined
  const date = new Date(raw)
  return Number.isNaN(date.getTime()) ? undefined : date
}

/** True once the player has a stored full name (or, for older sessions, a first name). */
export function isJoined(): boolean {
  return readFullName() !== undefined || read(PLAYER_NAME_STORAGE_KEY) !== undefined
}

export function isBound(): boolean {
  return read(BOUND_STORAGE_KEY) === 'true'
}

export function setBound(bound: boolean): void {
  try {
    if (bound) window.sessionStorage.setItem(BOUND_STORAGE_KEY, 'true')
    else window.sessionStorage.removeItem(BOUND_STORAGE_KEY)
  } catch {
    /* storage unavailable */
  }
}
