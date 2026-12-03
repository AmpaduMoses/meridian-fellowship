export const PLAYER_NAME_KEY = 'meridian.playerName'

/** Reads the player's first name from sessionStorage. Returns undefined when absent, blank or unavailable. */
export function readPlayerName(): string | undefined {
  try {
    const raw = window.sessionStorage.getItem(PLAYER_NAME_KEY)
    if (raw === null) return undefined
    const name = raw.trim()
    return name.length > 0 ? name : undefined
  } catch {
    return undefined
  }
}

export const FULL_NAME_KEY = 'meridian.fullName'

/** Reads the stored full name, falling back to the first-name key for older sessions. */
export function readStoredFullName(): string | undefined {
  try {
    const raw = window.sessionStorage.getItem(FULL_NAME_KEY)
    const name = raw?.trim() ?? ''
    if (name.length > 0) return name
  } catch {
    /* fall through to the first-name key */
  }
  return readPlayerName()
}
