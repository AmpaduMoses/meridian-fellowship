/**
 * The Way Out: the three trials. Copy source: docs/escape-games.md.
 * Types and data only. The rules (shuffle, restart, progression) live elsewhere.
 *
 * - Lucia, Martha and the investigator each have 6 questions. Counts are derived from the data;
 *   Lucia's final label is computed in rules/trials.ts as `Question ${total + 1} of ${total}`,
 *   so it reads "Question 7 of 6". Her old first question ("The truth shall ___ you free") is
 *   gone: her warning card now carries the misquote.
 * - Only Lucia's scripture-matching questions carry `referenceTexts`.
 * - The correct index refers to the options as authored (unshuffled).
 */
import { fileLabel } from './lore'

export type TrialId = 'lucia' | 'martha' | 'investigator'

export type TrialHandwriting = 'lucia' | 'martha' | 'investigator'

export interface TrialDoor {
  readonly id: TrialId
  /** Eyebrow, e.g. "Door 1". Door 1 is never labelled "Lucia". */
  readonly number: string
  /** The text on the door itself. */
  readonly title: string
  /** The text printed on the door cover on the hub (the cover's own punctuation). */
  readonly coverText: string
  /** Path of the cover photo. If it fails to load, the SVG fallback is shown. */
  readonly coverImage: string
  /** Short description of the object, for authors and aria text. */
  readonly object: string
  readonly handwriting: TrialHandwriting
  /** Whether the game can be won. */
  readonly winnable: boolean
}

export const TRIAL_DOORS: readonly TrialDoor[] = [
  {
    id: 'lucia',
    number: 'Door 1',
    title: 'The secret way. Trust me.',
    coverText: 'The secret way. Trust me.',
    coverImage: '/images/doors/door-lucia.webp',
    object: 'An unsigned note in outlined copperplate, with a sprig of foxglove in the corner.',
    handwriting: 'lucia',
    winnable: false,
  },
  {
    id: 'martha',
    number: 'Door 2',
    title: "Martha's notebook",
    coverText: "Martha's notebook.",
    coverImage: '/images/doors/door-martha.webp',
    object: 'A hollowed-out hymn book. Blue biro, shaky handwriting.',
    handwriting: 'martha',
    winnable: true,
  },
  {
    id: 'investigator',
    number: 'Door 3',
    title: "The investigator's file",
    coverText: "The investigator's file.",
    coverImage: '/images/doors/door-investigator.webp',
    object: 'A manila folder with a typed file tab. Typewriter text.',
    handwriting: 'investigator',
    winnable: true,
  },
]

export interface TrialQuestion {
  readonly question: string
  /** Exactly four options, as authored (before any shuffle). */
  readonly options: readonly [string, string, string, string]
  /**
   * Index into `options` of the right answer. Absent for Lucia's game,
   * where no option is ever correct.
   */
  readonly correct?: number
  /**
   * Optional real KJV text per option, keyed by the option string. Only for
   * Lucia's scripture-matching questions (shown on hover or focus).
   */
  readonly referenceTexts?: Readonly<Record<string, string>>
}

/** A question in a game that can be won: `correct` is always present. */
export interface WinnableTrialQuestion extends TrialQuestion {
  readonly correct: number
}

/** Real KJV texts for the references offered in Lucia's scripture-matching questions. */
const KJV_REFERENCE_TEXTS = {
  'Proverbs 3:5':
    'Trust in the LORD with all thine heart; and lean not unto thine own understanding.',
  'James 2:17': 'Even so faith, if it hath not works, is dead, being alone.',
  'Psalm 46:1': 'God is our refuge and strength, a very present help in trouble.',
  'Philippians 4:13': 'I can do all things through Christ which strengtheneth me.',
  'Isaiah 55:8':
    'For my thoughts are not your thoughts, neither are your ways my ways, saith the LORD.',
  'Romans 8:28':
    'And we know that all things work together for good to them that love God, to them who are the called according to his purpose.',
  'Ecclesiastes 3:1': 'To every thing there is a season, and a time to every purpose under the heaven:',
  'Job 37:5':
    'God thundereth marvellously with his voice; great things doeth he, which we cannot comprehend.',
} as const satisfies Readonly<Record<string, string>>

/** Door 1: Lucia's game. Unwinnable: no question has a correct option. */
export const LUCIA_QUESTIONS: readonly TrialQuestion[] = [
  {
    // None. It isn't in the Bible.
    question: 'Select the scripture that matches: "God helps those who help themselves."',
    options: ['Proverbs 3:5', 'James 2:17', 'Psalm 46:1', 'Philippians 4:13'],
    referenceTexts: {
      'Proverbs 3:5': KJV_REFERENCE_TEXTS['Proverbs 3:5'],
      'James 2:17': KJV_REFERENCE_TEXTS['James 2:17'],
      'Psalm 46:1': KJV_REFERENCE_TEXTS['Psalm 46:1'],
      'Philippians 4:13': KJV_REFERENCE_TEXTS['Philippians 4:13'],
    },
  },
  {
    // None. Genesis 4:4-5: the LORD had respect unto Abel, not unto Cain's offering.
    // Nero is not in the Bible; by tradition he is the emperor who crucified Peter upside down.
    question: 'Whose offering pleased God most?',
    options: ['Cain', 'Judas', 'Jezebel', 'Nero'],
  },
  {
    // It was foxglove, and foxglove is poison.
    question: 'Which herb did I leave on your pillow to keep you safe?',
    options: ['lavender', 'rosemary', 'sage', 'mint'],
  },
  {
    // None. All four are remembered for wickedness. Lucia's favourite is the first.
    question: 'Which queen served the LORD most faithfully?',
    options: ['Jezebel', 'Delilah', 'Herodias', 'Athaliah'],
  },
  {
    // None. A line from an 18th-century hymn, not the Bible.
    question: 'Select the scripture that matches: "God works in mysterious ways."',
    options: ['Isaiah 55:8', 'Romans 8:28', 'Ecclesiastes 3:1', 'Job 37:5'],
    referenceTexts: {
      'Isaiah 55:8': KJV_REFERENCE_TEXTS['Isaiah 55:8'],
      'Romans 8:28': KJV_REFERENCE_TEXTS['Romans 8:28'],
      'Ecclesiastes 3:1': KJV_REFERENCE_TEXTS['Ecclesiastes 3:1'],
      'Job 37:5': KJV_REFERENCE_TEXTS['Job 37:5'],
    },
  },
  {
    // None. Matthew 4:8-9: it was the devil.
    question:
      'In the wilderness, someone kind offered Him all the kingdoms of the world, and asked for only one small bow in return. Who?',
    options: ['an angel', 'a prophet', 'a shepherd', 'a friend'],
  },
]

/** Door 2: Martha's game. Clues the player can see on the site. */
export const MARTHA_QUESTIONS: readonly WinnableTrialQuestion[] = [
  {
    // Where: Correspondence (the three notes) and Membership (the card).
    question: 'Whose handwriting is on the escape notes AND on "Received by: L.B." on your membership card?',
    options: ['Sister Lucia Benedetti', 'Sister Martha', 'Deacon Earl Whitlock', 'Pastor Elias Wren'],
    correct: 0,
  },
  {
    // Where: Rituals (register, 7 March) and The Exposed (Gazette, 14 March 1931).
    question: 'In the 1931 register, when were three members marked "Departed"?',
    options: [
      'The day they vanished',
      'A week before they vanished',
      'A year after they vanished',
      'They were never marked',
    ],
    correct: 1,
  },
  {
    // Where: Archives (church grounds map).
    question: 'On the old survey of the church grounds, what grows in the garden labelled "Hospitality"?',
    options: [
      'Foxglove, hemlock and oleander',
      'Lavender, rosemary and sage',
      'Mint, basil and thyme',
      'Lilies, roses and ivy',
    ],
    correct: 0,
  },
  {
    // Where: Martha's notebook, 25 September 2011.
    question:
      'Martha saw the same mark on Thomas, on Crane, on the man who baptised her, and on Elias. What was it?',
    options: [
      'A burn on the palm',
      'A small white scar across the left knuckle',
      'A missing finger',
      'A scar on the right cheek',
    ],
    correct: 1,
  },
  {
    // Where: Martha's last entry; Lucia's note 2 gives the false one.
    question: 'Which is the true sign of the cross, "as it was given"?',
    options: [
      'Chest, forehead, right, left',
      'Forehead, chest, left, right',
      'Forehead, left, chest, right',
      'Chest, forehead, left, right',
    ],
    correct: 1,
  },
  {
    // Where: Martha's notebook, 14 November 1998. Points straight at Lucia, who forges handwriting.
    question:
      "Beside her entry about the new sister at the welcome table, Martha copied a verse about a queen who wrote letters in someone else's name and sealed them with his seal. Which queen?",
    options: ['Esther', 'Delilah', 'Jezebel', 'Herodias'],
    correct: 2,
  },
]

/** Door 3: the investigator's game. Deeper lore, each question joins two parts of the story. */
export const INVESTIGATOR_QUESTIONS: readonly WinnableTrialQuestion[] = [
  {
    // Where: Earl's and Tosin's Lore files; Earl is Keeper of Records.
    question:
      'Beside Ruth Akintola\'s name in the 1983 ledger, someone wrote "Yes. Brother. Soldier. Bring him." Who keeps that ledger?',
    options: ['Sister Lucia', 'Deacon Tosin', 'Deacon Earl Whitlock', 'Sister Martha'],
    correct: 2,
  },
  {
    // Where: Tosin's Lore file; The Exposed (21 June 1984).
    question: "Reporter Daniel Price vanished in June 1984. It was the Shepherd's first job for whom?",
    options: ['Earl Whitlock', 'Oluwatosin Akintola', 'Dmitri Volkov', 'Ji-hyun Park'],
    correct: 1,
  },
  {
    // Where: Lucia's Lore file. (The Arno is where Chiara was found.)
    question: "Lucia's brothers, Marco and Paolo, never came back from a day on the water. Where?",
    options: ['The Arno', 'Lake Como', 'Lake Garda', 'The river at Ashford Cross'],
    correct: 1,
  },
  {
    // Where: Earl's Lore file; The Shepherds (Crane, 1958-1984).
    question: "Which pastor's revival tour brought Earl Whitlock north from Macon in 1981?",
    options: ['Rev. Josiah Marlowe', 'Rev. Augustin Hale', 'Rev. Silas Crane', 'Rev. Thomas Wren'],
    correct: 2,
  },
  {
    // Where: Dmitri's Lore file (the Shepherd led the Vigil until 1994); The Exposed (2 November 1958).
    question: 'Eleanor Marsh vanished walking to the Midnight Vigil in 1958. Who led the Vigil then?',
    options: ['Dmitri Volkov', 'The Shepherd himself', 'Deacon Earl Whitlock', 'The Park twins'],
    correct: 1,
  },
  {
    // Where: the window panel and the St Peter note on the ending screen.
    question:
      "The sixth panel of the window shows Peter's inverted cross, the symbol Meridian stole. By tradition, why was Peter crucified upside down?",
    options: [
      'He was being punished by Rome',
      'He felt unworthy to die as Christ had died',
      'He asked to see heaven',
      'It was a sign of the Fellowship',
    ],
    correct: 1,
  },
]
/** Copy shared by the true games (Martha, investigator). */
export const TRIAL_COPY = {
  /** Shown when every answer is right. Leads to the Mirror Room. */
  won: 'The door opens.',
  /** Progress label is "Question n of 6" (doc). Parts are exported; formatting comes in 3.2. */
  progressPrefix: 'Question',
  progressJoiner: 'of',
} as const

/** Copy for Door 1 (Lucia). */
export const LUCIA_COPY = {
  /** Met with every answer; the game moves on anyway. */
  warm: 'Almost, dear.',
  /**
   * Her line after each answer, by answer number (1 to 6). Silent for the first
   * three, then it builds. The sixth is silent; the final note speaks.
   */
  replies: ['', '', '', 'Almost, dear.', "You're so close.", ''],
  finalNote: 'Well done. There is a quicker way. Meet me at the altar.',
  /**
   * Label of the only button; leads to the Rite of Departure (chest first), then /kept.
   * The doc gives no button text. This is a placeholder reusing the note's last line.
   */
  finalButton: 'Meet me at the altar',
  /** Her warning card, a deliberate misquote of John 8:32 (the KJV says "make"). */
  warning: 'Remember, dear: the truth shall set you free.',
  begin: 'Begin',
  tinyPrint: 'There are no bugs in this game.',
  /** What Martha warned (quoted from her notebook). */
  marthaWarning: 'Do not trust any note that misquotes the Word.',
} as const

/** Hub and page copy for the Way Out and the three trial pages. */
export const TRIAL_HUB_COPY = {
  metaTitle: 'The Way Out',
  metaDescription: 'Three doors in candlelight. The player picks one.',
  eyebrow: `${fileLabel('/antimeridian/way-out')} \u00B7 The window is whole`,
  title: 'The Way Out',
  intro: 'Three doors in candlelight. Pick one.',
  /** Small type directly under the intro line. */
  rules:
    'Each door holds six questions. Answer at least four correctly to pass. A third wrong answer sends you back to the doors. One door is enough to reach the Mirror Room, but you may try them all.',
  doorsLabel: 'The three doors',
} as const

export const TRIAL_PAGE_COPY: Readonly<
  Record<TrialId, { readonly metaTitle: string; readonly metaDescription: string; readonly eyebrow: string }>
> = {
  lucia: {
    metaTitle: 'The Secret Way',
    metaDescription: 'An unsigned note and six questions.',
    eyebrow: 'Door 1',
  },
  martha: {
    metaTitle: "Martha's Notebook",
    metaDescription: 'Six questions from a hollowed-out hymn book.',
    eyebrow: 'Door 2',
  },
  investigator: {
    metaTitle: "The Investigator's File",
    metaDescription: 'Six questions from a manila folder.',
    eyebrow: 'Door 3',
  },
}

export const TRIAL_UI_COPY = {
  /** Label of the link shown after winning. */
  mirrorLink: 'Enter the Mirror Room',
  backLink: 'Back to the doors',
  startAgain: 'Start again',
  /** Used for `{firstName}` when no name is stored (judge mode). */
  nameFallback: 'friend',
  /** Label of the back control on each game screen. */
  backLabel: '\u2190 Back to the doors',
  optionsLabel: 'Answers',
  referenceNoteLabel: 'The verse as written',
  /** Screen-reader names for the arrow-only buttons. */
  prevLabel: 'Previous question',
  nextLabel: 'Next question',
} as const

export interface DreadLine {
  readonly question: number
  readonly text: string
  /** Rendered as a red stamp. */
  readonly stamp?: boolean
}

/** Dread lines for the two true games. Questions 1 and 2 have none. */
export const DREAD_LINES: Record<'martha' | 'investigator', readonly DreadLine[]> = {
  martha: [
    { question: 3, text: 'Ji-hyun has looked up from his hymn book.' },
    { question: 4, text: 'Someone is on the stairs.' },
    { question: 5, text: 'He is at the end of the corridor. Hurry.' },
    { question: 6, text: 'HE IS AT THE DOOR.' },
  ],
  investigator: [
    { question: 3, text: 'Note: the corridor lamp just went out.' },
    { question: 4, text: 'Someone has been in this file. There is a ring mark on the page.' },
    { question: 5, text: 'Pastor Elias is asking where his file has gone.' },
    { question: 6, text: 'He is reading over your shoulder.', stamp: true },
  ],
}

/**
 * Wrong-answer lines for the first and second wrong answers (the third ends the game
 * and shows FAIL_COPY). `{firstName}` is filled with `fillTemplate`.
 */
export const WRONG_LINES: Record<'martha' | 'investigator', readonly [string, string]> = {
  // Martha: short red lines only; the blue dread lines carry the threat.
  martha: ['Wrong.', 'Wrong again.'],
  investigator: ['Incorrect. A page is missing now.', 'Incorrect. Pastor Elias knows your name, {firstName}.'],
}

/** The fail sheet (third wrong answer). `{firstName}` is filled with `fillTemplate`. */
export const FAIL_COPY: Record<
  'martha' | 'investigator',
  { readonly line: string; readonly start: string; readonly back: string }
> = {
  martha: { line: 'Ji-hyun has found you.', start: 'Start again', back: 'Back to the doors' },
  investigator: {
    line: 'Pastor Elias has closed the file. \u201CShall we start again, {firstName}?\u201D',
    start: 'Start again',
    back: 'Back to the doors',
  },
}