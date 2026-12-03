import type { PanelId } from '../../features/archive/rules/shatteredWindow'

/** Clue for one window shard: a riddle, then one gentler hint. Source: docs/exposed-and-clues.md. */
export interface MarthaClue {
  id: PanelId
  name: string
  /** Level 1: shown at once. */
  riddle: string
  /** Level 2: one more clue, shown at once by "Tell me more". Gentle, never the exact place. */
  nudge: string
  /** The exact place. Not shown to the player; kept for reference and tests. */
  place: string
}

export const MARTHA_CLUES: readonly MarthaClue[] = [
  {
    id: 'the-wolf',
    name: 'The Wolf',
    riddle: 'There is a wolf among the singers. His own name gives him away.',
    nudge: 'He leads the choir. Say his surname slowly, in his own language.',
    place: "The Lightbearers → Dmitri's Lore → the word volk.",
  },
  {
    id: 'the-denial',
    name: 'The Denial',
    riddle: 'One man asks the same question every sixth of June. Find the answer he is always given.',
    nudge: 'His sister went in before him. Every year he asks for her, and every year he is told to wait.',
    place: "The Lightbearers → Tosin's Lore → \"Not yet.\"",
  },
  {
    id: 'the-last-supper',
    name: 'The Last Supper',
    riddle: 'On Wednesdays I count the plates.',
    nudge: 'I write the number down each week. It is never the number of chairs.',
    place: "Correspondence → Martha's notebook → \"one place more\".",
  },
  {
    id: 'the-kiss',
    name: 'The Kiss',
    riddle: 'A betrayal is always sealed. Look for the seal that prints the wrong way up.',
    nudge: 'The shepherds wrote letters too. One of them closed his with a seal turned upside down.',
    place: "Correspondence → Thomas Wren's letter → the brass seal.",
  },
  {
    id: 'the-trial',
    name: 'The Trial',
    riddle: 'Everyone who came close is pinned to one wall. Follow the threads to where they meet.',
    nudge: 'Red for the ones who vanished. Black for where he stood. Find the knot.',
    place: 'The Exposed → the knot between the 1984 and 2009 threads.',
  },
  {
    id: 'peters-cross',
    name: "Peter's Cross",
    riddle: 'He has worn a cross at his throat in every face. Look at the newest one.',
    nudge: 'Peter asked to die upside down. Someone here wears that cross every day.',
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