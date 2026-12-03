/** True from 00:00 through 02:59 local time, false otherwise. */
export function isLiveWindow(now: Date): boolean {
  return now.getHours() < 3
}
