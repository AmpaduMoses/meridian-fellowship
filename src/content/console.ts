/**
 * Console layer copy (Requirement 4.15). Riddles follow docs/exposed-and-clues.md
 * (Martha's shard clues, level 1) and never name the exact place (4.9, 4.16).
 */

import type { PanelId } from '../features/archive/rules/shatteredWindow'

export interface ConsoleContent {
  readonly lightWelcome: string
  readonly lightWatching: string
  readonly lightWatchingDelayMs: number
  readonly darkWarning: string
  readonly darkStuck: string
  readonly boundLine: (memberNumber: string) => string
  readonly marthaCantHelp: string
  readonly marthaAllFound: string
  readonly marthaMailFirst: string
}

/** `%c` CSS strings for each console message. */
export interface ConsoleStyles {
  readonly lightWelcome: string
  readonly lightWatching: string
  readonly darkWarning: string
  readonly darkStuck: string
  readonly bound: string
}

export interface ShardRiddle {
  readonly id: PanelId
  readonly riddle: string
}

export const consoleContent: ConsoleContent = {
  lightWelcome:
    'Welcome to The Meridian Fellowship. Curious how things work? Our tech volunteers meet on Wednesdays.',
  lightWatching: 'We see you looking. Most people never do.',
  lightWatchingDelayMs: 4000,
  darkWarning:
    "If you can read this, you're looking underneath. So was Daniel Price. Be quicker than he was.",
  darkStuck: 'Stuck? Type martha() and press Enter.',
  boundLine: (memberNumber: string): string =>
    `Member No. ${memberNumber}. Status: KEPT. Leaves: never.`,
  marthaCantHelp: "She can't help you now.",
  marthaAllFound: 'You have them all. Now go, before the bell.',
  marthaMailFirst: "He writes to all of them. Don't answer.",
}

/** The player's member number once bound (matches the membership card). */
export const BOUND_MEMBER_NUMBER = '114204'

export const consoleStyles: ConsoleStyles = {
  lightWelcome: 'color:#B8954A;font-family:Georgia,"Times New Roman",serif;font-size:14px;',
  lightWatching: 'color:#9a9a9a;font-size:10px;',
  darkWarning: 'color:#4f8cff;font-size:13px;',
  darkStuck: 'color:#4f8cff;font-size:13px;',
  bound: 'color:#D4161E;font-family:"IBM Plex Mono",Consolas,monospace;font-size:13px;',
}

/** One Riddle per Shard, in Window_Order: Wolf, Last Supper, Kiss, Denial, Trial, Peter's Cross. */
export const SHARD_RIDDLES: readonly ShardRiddle[] = [
  {
    id: 'the-wolf',
    riddle: 'There is a wolf among the singers. His own name gives him away.',
  },
  {
    id: 'the-last-supper',
    riddle: 'On Wednesdays I count the plates.',
  },
  {
    id: 'the-kiss',
    riddle: 'A betrayal is always sealed. Look for the seal that prints the wrong way up.',
  },
  {
    id: 'the-denial',
    riddle:
      'One man asks the same question every sixth of June. Find the answer he is always given.',
  },
  {
    id: 'the-trial',
    riddle:
      'Everyone who came close is pinned to one wall. Follow the threads to where they meet.',
  },
  {
    id: 'peters-cross',
    riddle: 'He has worn a cross at his throat in every face. Look at the newest one.',
  },
]
