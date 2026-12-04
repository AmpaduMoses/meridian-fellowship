/** The Friday Midnight Vigil is live from Friday 00:00 through 02:59 local time. */
export const VIGIL_WEEKDAY = 5

export function isLiveWindow(now: Date): boolean {
  return now.getDay() === VIGIL_WEEKDAY && now.getHours() < 3
}
