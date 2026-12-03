export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6

/**
 * Next occurrence of `weekday` on or after the reference's local date,
 * at local midnight. Built from calendar fields so DST cannot shift the day.
 */
export function nextWeekday(reference: Date, weekday: Weekday): Date {
  const delta = (weekday - reference.getDay() + 7) % 7
  return new Date(reference.getFullYear(), reference.getMonth(), reference.getDate() + delta)
}
