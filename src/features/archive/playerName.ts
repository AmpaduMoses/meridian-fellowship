import { safeSession } from '../storage/safeStorage'

export const PLAYER_NAME_KEY = 'meridian.playerName'

/** Reads the player's first name from sessionStorage. Returns undefined when absent, blank or unavailable. */
export function readPlayerName(): string | undefined {
  const raw = safeSession.get(PLAYER_NAME_KEY)
  if (raw === undefined) return undefined
  const name = raw.trim()
  return name.length > 0 ? name : undefined
}

export const FULL_NAME_KEY = 'meridian.fullName'

/** Reads the stored full name, falling back to the first-name key for older sessions. */
export function readStoredFullName(): string | undefined {
  const name = safeSession.get(FULL_NAME_KEY)?.trim() ?? ''
  if (name.length > 0) return name
  return readPlayerName()
}
