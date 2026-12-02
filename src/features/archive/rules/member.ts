/** The sample visitor's full name, used until the visitor issues their own card. */
export const DEFAULT_FULL_NAME = 'Sarah Collins';

/**
 * Format a join time in the visitor's own clock (en-GB, 24-hour),
 * e.g. "1 December 2026, 00:51". Nothing is stored or transmitted.
 */
export function formatJoinedAt(date: Date): string {
  const day = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
  const time = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(date);
  return `${day}, ${time}`;
}

/** Returns the trimmed name, or null when the input is not a non-empty string. */
export function normalizeName(name: unknown): string | null {
  if (typeof name !== 'string') return null;
  const trimmed = name.trim();
  return trimmed === '' ? null : trimmed;
}
