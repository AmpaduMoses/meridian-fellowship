const formatter = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

/** Formats a date such as "Sunday 14 June" (en-GB, local time). */
export function formatEventDate(date: Date): string {
  return formatter.format(date).replace(',', '')
}
