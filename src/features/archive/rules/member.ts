/** Shown wherever a name would print but none has been given. */
export const UNRECORDED_NAME = '[unrecorded]';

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

/** Returns the trimmed name, or '' when the input is blank or not a string. */
export function normalizeName(name: unknown): string {
  if (typeof name !== 'string') return '';
  return name.trim();
}
