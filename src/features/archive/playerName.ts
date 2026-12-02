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
