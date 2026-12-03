import { safeSession } from '../storage/safeStorage'

export interface PlayerPrayer {
  /** 1..500 characters after trimming. */
  text: string
  /** 1..40 characters after trimming. Optional. */
  firstName?: string
  /** ISO timestamp. */
  createdAt: string
}

export const PRAYER_STORAGE_KEY = 'meridian.prayer'
export const PRAYER_MAX_LENGTH = 500
export const PRAYER_NAME_MAX_LENGTH = 40

export function isPrayerTextValid(text: string): boolean {
  return text.trim().length > 0
}

/**
 * Trims the input and enforces the length limits. Returns undefined when the
 * prayer text is empty or whitespace only. Over-long text is cut to the limit.
 * A blank first name is dropped.
 */
export function normalisePrayer(
  input: { text: string; firstName?: string },
  now: Date = new Date(),
): PlayerPrayer | undefined {
  const text = input.text.trim().slice(0, PRAYER_MAX_LENGTH).trim()
  if (text.length === 0) return undefined
  const name = (input.firstName ?? '').trim().slice(0, PRAYER_NAME_MAX_LENGTH).trim()
  const prayer: PlayerPrayer = { text, createdAt: now.toISOString() }
  if (name.length > 0) prayer.firstName = name
  return prayer
}

export function savePrayer(p: PlayerPrayer): void {
  safeSession.set(PRAYER_STORAGE_KEY, JSON.stringify(p))
}

/** Never throws. Returns undefined for anything that is not a valid saved prayer. */
export function parsePrayer(raw: string | null | undefined): PlayerPrayer | undefined {
  if (typeof raw !== 'string' || raw.length === 0) return undefined
  let data: unknown
  try {
    data = JSON.parse(raw)
  } catch {
    return undefined
  }
  if (typeof data !== 'object' || data === null || Array.isArray(data)) return undefined
  const rec = data as Record<string, unknown>
  const { text, firstName, createdAt } = rec
  if (typeof text !== 'string') return undefined
  const trimmed = text.trim()
  if (trimmed.length === 0 || trimmed.length > PRAYER_MAX_LENGTH) return undefined
  if (typeof createdAt !== 'string' || Number.isNaN(Date.parse(createdAt))) return undefined
  const prayer: PlayerPrayer = { text, createdAt }
  if (firstName !== undefined) {
    if (typeof firstName !== 'string') return undefined
    const n = firstName.trim()
    if (n.length === 0 || n.length > PRAYER_NAME_MAX_LENGTH) return undefined
    prayer.firstName = firstName
  }
  return prayer
}

export function readPrayer(): PlayerPrayer | undefined {
  return parsePrayer(safeSession.get(PRAYER_STORAGE_KEY))
}
