export const PLAYER_NAME_KEY = 'meridian.playerName'

/** Reads the player's name from sessionStorage. Returns undefined when absent, blank or unavailable. */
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

/** Alternate key named in the brief. Read-only fallback. */
export const FULL_NAME_KEY = 'meridian.fullName'

/** Reads a stored name from either key, preferring PLAYER_NAME_KEY. */
export function readStoredFullName(): string | undefined {
  const preferred = readPlayerName()
  if (preferred) return preferred
  try {
    const raw = window.sessionStorage.getItem(FULL_NAME_KEY)
    const name = raw?.trim() ?? ''
    return name.length > 0 ? name : undefined
  } catch {
    return undefined
  }
}
