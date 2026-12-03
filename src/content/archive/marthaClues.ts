import type { PanelId } from '../../features/archive/rules/shatteredWindow'

/** Three-level clue for one window shard. Source: docs/exposed-and-clues.md. */
export interface MarthaClue {
  id: PanelId
  name: string
  /** Level 1: shown at once. */
  riddle: string
  /** Level 2: unlocked by "Tell me more" after 60 seconds. */
  nudge: string
  /** Level 3: unlocked by "Where exactly?" 60 seconds after that. */
  place: string
}

export const MARTHA_CLUES: readonly MarthaClue[] = [
  {
    id: 'the-wolf',
    name: 'The Wolf',
    riddle: 'There is a wolf among the singers. His own name gives him away.',
    nudge: "Read Brother Dmitri's file.",
    place: "The Lightbearers → Dmitri's Lore → the word volk.",
  },
  {
    id: 'the-denial',
    name: 'The Denial',
    riddle: 'One man asks the same question every sixth of June. Find the answer he is always given.',
    nudge: "Read Deacon Tosin's file.",
    place: "The Lightbearers → Tosin's Lore → \"Not yet.\"",
  },
  {
    id: 'the-last-supper',
    name: 'The Last Supper',
    riddle: 'On Wednesdays I count the plates.',
    nudge: 'My notebook, in Correspondence.',
    place: "Correspondence → Martha's notebook → \"one place more\".",
  },
  {
    id: 'the-kiss',
    name: 'The Kiss',
    riddle: 'A betrayal is always sealed. Look for the seal that prints the wrong way up.',
    nudge: "Thomas Wren's letter to Lucia.",
    place: "Correspondence → Thomas Wren's letter → the brass seal.",
  },
  {
    id: 'the-trial',
    name: 'The Trial',
    riddle: 'Everyone who came close is pinned to one wall. Follow the threads to where they meet.',
    nudge: 'The Exposed.',
    place: 'The Exposed → the knot between the 1984 and 2009 threads.',
  },
  {
    id: 'peters-cross',
    name: "Peter's Cross",
    riddle: 'He has worn a cross at his throat in every face. Look at the newest one.',
    nudge: 'The Shepherds, the last portrait.',
    place: "The Shepherds → the cross at Elias's neck in the last portrait.",
  },
]

/** UI labels for Martha's clues. */
export const MARTHA_PAGE_COPY = {
  title: "Martha's clues",
  byline: 'Sister Martha K. · member since 1958',
  intro: "I can't take you there myself. They watch me. But I wrote down where the pieces are.",
  /** The short brief at the top, like a game tutorial card. Dismissed once per visit. */
  briefLabel: 'Who is Martha?',
  briefRole: 'Your only friend inside. She has hidden notes on where the six pieces of the window are.',
  briefDismiss: 'Got it',
  briefShowAria: 'Who is Martha? Show the brief again',
  closeLabel: 'Close',
  closeAriaLabel: "Close Martha's clues",
  openAriaLabel: "Open Martha's clues",
  counterAriaLabel: 'Go to the stained-glass window',
  tabLabel: "Martha's clues",
  hintLabel: 'Tell me more',
  showLabel: 'Where exactly?',
  allFound: 'Every piece is back in the window.',
  foundSuffix: 'found',
  waitNote: 'Martha is still writing…',
} as const