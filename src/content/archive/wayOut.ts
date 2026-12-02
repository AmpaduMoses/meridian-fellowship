/**
 * Way Out hub ("The Way Out") and Examination (Door 1) copy. Derived from the
 * Reference routes/way-out.tsx, routes/examination.tsx and lib/way-out.ts, and
 * Requirements 24 and 25. Pages build links with `archivePath(route, hash)`;
 * no paths are hard-coded here.
 */
import type { ArchiveRouteKey } from '../../features/archive/routes'

export interface Door {
  /** Eyebrow shown under the door, e.g. "Door 1". */
  readonly number: string
  /** Visible title. Door 4 has none. */
  readonly title?: string
  /** Handwritten text drawn on the door leaf (Lucia's script). */
  readonly handwritten?: string
  /** Route key for `archivePath`. */
  readonly route: ArchiveRouteKey
  /** Optional hash for `archivePath`. */
  readonly hash?: string
  /** False renders a sealed door: no link, no tab stop, `aria-disabled="true"`. */
  readonly open: boolean
}

export const WAY_OUT = {
  metaTitle: 'The Way Out',
  metaDescription: 'Four doors in candlelight. The player picks one.',
  eyebrow: 'The window is whole',
  title: 'The Way Out',
  intro: 'Four doors in candlelight. Pick one.',
  /** Shown on a door whose page is not built. */
  sealed: 'Not yet open.',
} as const

export const DOORS: readonly Door[] = [
  { number: 'Door 1', title: 'The Examination', route: 'examination', open: true },
  { number: 'Door 2', title: 'The Bell', route: 'the-bell', open: false },
  { number: 'Door 3', title: 'The Watchers', route: 'the-watchers', open: false },
  {
    number: 'Door 4',
    handwritten: 'The secret way.\nTrust me.',
    route: 'rituals',
    hash: 'rite-of-departure',
    open: true,
  },
]

export interface ExaminationQuestion {
  readonly question: string
  /** Four answers, lettered A to D by index. */
  readonly answers: readonly string[]
  /** Index of the correct answer. */
  readonly correct: number
}

export const EXAMINATION_COPY = {
  metaTitle: 'The Examination',
  metaDescription: 'Three questions. A wrong answer returns to the beginning.',
  eyebrow: 'Door 1',
  title: 'The Examination',
  /** `{n}` and `{total}` are replaced by the page. */
  progress: 'Question {n} of {total}',
  /** Shown in an assertive live region after a wrong answer. */
  noticed: 'Ji-hyun has noticed you.',
} as const

export const EXAMINATION: readonly ExaminationQuestion[] = [
  {
    question: 'Which of these is NOT in the Bible?',
    answers: [
      '\u201CGod helps those who help themselves.\u201D',
      '\u201CJesus wept.\u201D (John 11:35)',
      '\u201CBe still, and know that I am God.\u201D (Psalm 46:10)',
      '\u201CThe LORD is my shepherd; I shall not want.\u201D (Psalm 23:1)',
    ],
    correct: 0,
  },
  {
    question: 'A note in the archive quotes John 8:32. What does the verse really say?',
    answers: [
      '\u201CThe truth shall set you free.\u201D',
      '\u201CAnd ye shall know the truth, and the truth shall make you free.\u201D',
      '\u201CSeek the truth, and the door shall be opened.\u201D',
      '\u201CThe truth is a lamp unto the free.\u201D',
    ],
    correct: 1,
  },
  {
    question: 'Hebrews 13:8: who is \u2018the same yesterday, and to day, and for ever\u2019?',
    answers: ['The Shepherd', 'The Fellowship', 'Jesus Christ', 'The Light'],
    correct: 2,
  },
]

/** Correct answer index per question, for `answerExamination`. */
export const EXAMINATION_ANSWERS: readonly number[] = EXAMINATION.map((q) => q.correct)
