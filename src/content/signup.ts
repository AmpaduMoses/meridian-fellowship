/**
 * Copy for the join flow, the Reveal and the bound ending.
 * Questions, options and read-back lines follow the "Signup questions and
 * read-back lines" table in docs/concept-bible.md. Scripture is KJV, exact.
 * `{firstName}` and `{type}` are filled in by the components.
 */

export type QuestionKey =
  | 'fullName'
  | 'reason'
  | 'belonging'
  | 'beyond'
  | 'trust'
  | 'livesAlone'
  | 'emergency'
  | 'notice'
  | 'bloodType'
  | 'ready'

export interface SignupOption {
  /** Stored in meridian.answers. */
  readonly id: string
  readonly label: string
}

export interface SignupQuestion {
  readonly key: QuestionKey
  readonly prompt: string
  readonly kind: 'text' | 'choice'
  readonly helper?: string
  readonly options: readonly SignupOption[]
  /** Read-back line from the concept bible table. */
  readonly readback: string
}

export const SIGNUP_TOTAL_STEPS = 10

export const signupWelcome = {
  metaTitle: 'Become a member',
  heading: 'Welcome to Meridian',
  verse: 'Ye have not chosen me, but I have chosen you.',
  verseReference: 'John 15:16',
  beginLabel: 'Begin',
} as const

export const signupUi = {
  stepWord: 'Step',
  of: 'of',
  /** Flashes briefly in place of the step label at step 7. */
  flashLabel: 'SUBJECT RECORD 007',
  flashStep: 7,
  flashMs: 200,
  nextLabel: 'Continue',
  /** Leaves the flow for the homepage. There is no going back to change an answer. */
  homeLabel: '← Return to the homepage',
  finishLabel: 'Finish',
  nameLabel: 'Full name',
  nameHelper: 'Use a made-up name. It stays in this tab and is never sent anywhere.',
  nameRequired: 'Please enter a name to continue.',
  nameMaxLength: 60,
  optionsLabel: 'Answers',
  joinRequiredNote: 'Membership is required.',
} as const

export const SIGNUP_QUESTIONS: readonly SignupQuestion[] = [
  {
    key: 'fullName',
    prompt: "What's your full name?",
    kind: 'text',
    helper: signupUi.nameHelper,
    options: [],
    readback: 'I have called thee by thy name, {firstName}; thou art mine.',
  },
  {
    key: 'reason',
    prompt: 'What brings you to Meridian?',
    kind: 'choice',
    options: [
      { id: 'curiosity', label: 'Curiosity' },
      { id: 'friend', label: 'A friend invited me' },
      { id: 'community', label: 'Looking for community' },
      { id: 'unsure', label: 'Not sure yet' },
    ],
    readback: 'Your friend joined us last spring. They asked us to save you a seat.',
  },
  {
    key: 'belonging',
    prompt: 'What does belonging mean to you?',
    kind: 'choice',
    options: [
      { id: 'accepted', label: 'Accepted as I am' },
      { id: 'needed', label: 'People who need me' },
      { id: 'never-alone', label: 'Never alone again' },
    ],
    readback: 'We accept you exactly as you are. We will make the changes ourselves.',
  },
  {
    key: 'beyond',
    prompt: 'Do you believe in things beyond human understanding?',
    kind: 'choice',
    options: [
      { id: 'yes', label: 'Yes' },
      { id: 'sometimes', label: 'Sometimes' },
      { id: 'no', label: 'No' },
    ],
    readback: 'You were right. There are.',
  },
  {
    key: 'trust',
    prompt: 'Would you trust someone who promised to guide you?',
    kind: 'choice',
    options: [
      { id: 'completely', label: 'Yes, completely' },
      { id: 'earned', label: 'If they earned it' },
      { id: 'no', label: 'No' },
    ],
    readback: 'We have been earning it since 1906.',
  },
  {
    key: 'livesAlone',
    prompt: 'Do you live alone?',
    kind: 'choice',
    options: [
      { id: 'yes', label: 'Yes' },
      { id: 'no', label: 'No' },
    ],
    readback: 'You live alone. That makes this so much easier.',
  },
  {
    key: 'emergency',
    prompt: 'Who would you call in an emergency?',
    kind: 'choice',
    options: [
      { id: 'family', label: 'Family' },
      { id: 'friend', label: 'A friend' },
      { id: 'no-one', label: 'No one' },
    ],
    readback: 'Your family will receive a letter. It will be in your handwriting.',
  },
  {
    key: 'notice',
    prompt: "Would anyone notice if you didn't come home?",
    kind: 'choice',
    options: [
      { id: 'of-course', label: 'Of course' },
      { id: 'maybe', label: 'Maybe' },
      { id: 'probably-not', label: 'Probably not' },
    ],
    readback: 'You told us nobody would notice. We believe you.',
  },
  {
    key: 'bloodType',
    prompt: 'What is your blood type?',
    kind: 'choice',
    helper: 'For our records.',
    options: [
      { id: 'A', label: 'A' },
      { id: 'B', label: 'B' },
      { id: 'AB', label: 'AB' },
      { id: 'O', label: 'O' },
      { id: 'unknown', label: "Don't know" },
    ],
    readback: 'Type {type}. Noted.',
  },
  {
    key: 'ready',
    prompt: 'Ready to become part of something greater?',
    kind: 'choice',
    options: [
      { id: 'yes', label: 'Yes' },
      { id: 'think-so', label: 'I think so' },
      { id: 'no', label: 'No' },
    ],
    readback: 'You said yes. They all say yes.',
  },
]

/** Q10: the "No" button runs away; this is the option id that can never be chosen. */
export const RUNAWAY_OPTION_ID = 'no'
/** Keyboard focus on the runaway button moves to this option. */
export const RUNAWAY_FOCUS_TARGET_ID = 'think-so'

/** Q6 reveal lines by option id. */
export const REVEAL_LIVES_ALONE: Readonly<Record<string, string>> = {
  yes: 'You live alone. That makes this so much easier.',
  no: "Whoever you live with will be told you've gone away.",
}

/** Q8 reveal lines by option id. */
export const REVEAL_NOTICE: Readonly<Record<string, string>> = {
  'probably-not': 'You told us nobody would notice. We believe you.',
  maybe: "Maybe. We'll make sure of it.",
  'of-course': "They'll notice for a while.",
}

export const revealContent = {
  metaTitle: 'Welcome home',
  heading: "You're almost home.",
  acceptLabel: 'Accept',
  acceptHint: 'Touch the cross.',
  processingNote: 'Processing your initiation…',
  /** Isaiah 43:1 (KJV), with the player's first name. */
  nameLine: 'I have called thee by thy name, {firstName}; thou art mine.',
  welcomeLine: 'Welcome home, {firstName}. It is always midnight here.',
  enterLabel: 'Enter',
  /** Tab title after the reveal, when the player leaves the tab. */
  absenceTitle: 'Nobody would notice, {firstName}.',
  /** Shown when no name is stored. Never invent a name. */
  unrecordedName: '[unrecorded]',
  timing: {
    drainMs: 2000,
    processingMs: 2000,
    lineGapMs: 1500,
    cardDelayMs: 1500,
  },
} as const

export const boundContent = {
  testimonialAttribution: '{firstName}, member since tonight',
  testimonialQuote: 'I never wanted to leave.',
  testimonialPhotoLabel: 'Empty photo frame',
  /** Bio line under the name, in the same style as the other members' bios. */
  testimonialDetail: 'Came for one evening',
  testimonialPhoto: '/images/testimonial-saved-seat.webp',
  testimonialPhotoAlt: 'A reserved place card on an empty pew, with {firstName} written on it',
  vigilNote: 'Your seat is ready, {firstName}.',
  marthaLine: 'Not like that, child. Try again.',
  /** Seconds before Martha's line fades in on the homepage. */
  marthaDelayMs: 4000,
  /** The Kept page returns to the homepage on its own after this long. */
  autoReturnMs: 10000,
  fadeMs: 1500,
  luciaScratched: 'Scratched through. This door will not open again.',
} as const

/** Fills `{firstName}` and `{type}` placeholders. */
export function fillTemplate(template: string, values: Readonly<Record<string, string>>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match)
}

/** The label of the option the player chose, or undefined when unanswered. */
export function answerLabel(key: QuestionKey, optionId: string | undefined): string | undefined {
  if (optionId === undefined) return undefined
  return SIGNUP_QUESTIONS.find((q) => q.key === key)?.options.find((o) => o.id === optionId)?.label
}

/**
 * The read-back line for a question, with {type} filled from the blood-type answer.
 * Undefined when the question was not answered.
 */
export function readbackFor(key: QuestionKey, optionId: string | undefined): string | undefined {
  if (optionId === undefined) return undefined
  const question = SIGNUP_QUESTIONS.find((q) => q.key === key)
  if (!question) return undefined
  const label = answerLabel(key, optionId)
  const type = optionId === 'unknown' ? 'unknown' : (label ?? optionId)
  return fillTemplate(question.readback, { type })
}
