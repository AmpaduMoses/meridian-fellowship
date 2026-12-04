/**
 * Console layer, pure part (Requirement 4). Builds plain data for `console.log`
 * calls. Nothing here touches `console` or `window`; `useConsoleLayer` does that.
 */

import {
  BOUND_MEMBER_NUMBER,
  SHARD_RIDDLES,
  consoleContent as copy,
  consoleStyles as styles,
} from '../../content/console'
import type { PanelId } from '../archive/rules/shatteredWindow'

/** One `console.log('%c' + text, style)` call. `delayMs` defers it after the first. */
export interface ConsoleCall {
  readonly style: string
  readonly text: string
  readonly delayMs?: number
}

/** The first word of a name, or '' when blank. Never returns the full name (4.14). */
export function consoleFirstName(name: string | undefined): string {
  const trimmed = (name ?? '').trim()
  if (trimmed === '') return ''
  return trimmed.split(/\s+/)[0] ?? ''
}

/** Light side: welcome now, a faint second line after 4 seconds (4.1, 4.2). */
export function lightSideLogs(): readonly ConsoleCall[] {
  return [
    { style: styles.lightWelcome, text: copy.lightWelcome },
    { style: styles.lightWatching, text: copy.lightWatching, delayMs: copy.lightWatchingDelayMs },
  ]
}

/** Archive: the blue pair, or the single red line once bound (4.3, 4.4, 4.11). */
export function darkSideLogs(bound: boolean): readonly ConsoleCall[] {
  if (bound) {
    return [{ style: styles.bound, text: copy.boundLine(BOUND_MEMBER_NUMBER) }]
  }
  return [
    { style: styles.darkWarning, text: copy.darkWarning },
    { style: styles.darkStuck, text: copy.darkStuck },
  ]
}

/** The text `window.martha()` logs (4.8 to 4.10, 4.12, 4.13). */
export function buildMarthaLog(
  found: ReadonlySet<PanelId>,
  bound: boolean,
  mailRead: boolean,
): string {
  if (bound) return copy.marthaCantHelp
  const next = SHARD_RIDDLES.find((entry) => !found.has(entry.id))
  const body = next ? next.riddle : copy.marthaAllFound
  return mailRead ? `${copy.marthaMailFirst} ${body}` : body
}
