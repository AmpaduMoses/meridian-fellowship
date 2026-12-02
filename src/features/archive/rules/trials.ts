/**
 * Rules for the Way Out trials. Pure: no React, no DOM. Copy lives in
 * src/content/archive/trials.ts (source: docs/escape-games.md).
 *
 * Counts are derived from the data (Lucia 7, Martha 6, investigator 6), so
 * Lucia's final label computes to "Question 8 of 7".
 */
import {
  LUCIA_COPY,
  LUCIA_QUESTIONS,
  TRIAL_COPY,
  type TrialQuestion,
  type WinnableTrialQuestion,
} from '../../../content/archive/trials'

/** Returns a number in [0, 1), like Math.random. */
export type Rng = () => number

/** Small seeded generator (mulberry32) for tests and repeatable shuffles. */
export function seededRng(seed: number): Rng {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Fisher-Yates. Returns a new array; the input is not changed. */
export function shuffle<T>(items: readonly T[], rng: Rng): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.min(i, Math.floor(rng() * (i + 1)))
    const tmp = out[i] as T
    out[i] = out[j] as T
    out[j] = tmp
  }
  return out
}

export function progressLabel(n: number, total: number): string {
  return `${TRIAL_COPY.progressPrefix} ${n} ${TRIAL_COPY.progressJoiner} ${total}`
}

/* ---------- Winnable games (Martha, investigator) ---------- */

export interface ShuffledQuestion {
  readonly question: string
  /** Options in display order. */
  readonly options: readonly string[]
  /** Index into `options` of the right answer. */
  readonly correctIndex: number
}

export interface TrialState {
  readonly status: 'playing' | 'won'
  /** Zero-based index of the current question. */
  readonly index: number
  readonly questions: readonly ShuffledQuestion[]
  /** True once the player has answered wrongly at least once. */
  readonly noticed: boolean
}

function shuffleQuestion(q: WinnableTrialQuestion, rng: Rng): ShuffledQuestion {
  const order = shuffle(q.options.map((_, i) => i), rng)
  return {
    question: q.question,
    options: order.map((i) => q.options[i] as string),
    correctIndex: order.indexOf(q.correct),
  }
}

function shuffleAll(
  questions: readonly WinnableTrialQuestion[],
  rng: Rng,
): readonly ShuffledQuestion[] {
  return questions.map((q) => shuffleQuestion(q, rng))
}

export function createTrial(
  source: readonly WinnableTrialQuestion[],
  rng: Rng,
): TrialState {
  return { status: 'playing', index: 0, questions: shuffleAll(source, rng), noticed: false }
}

/**
 * Answers the current question. A wrong answer restarts at question 0 with
 * freshly shuffled options and sets `noticed`. A right answer advances; the
 * last right answer wins. A won trial ignores further answers.
 */
export function answerTrial(
  state: TrialState,
  source: readonly WinnableTrialQuestion[],
  optionIndex: number,
  rng: Rng,
): TrialState {
  if (state.status === 'won') return state
  const current = state.questions[state.index]
  if (!current) return state
  if (optionIndex !== current.correctIndex) {
    return { status: 'playing', index: 0, questions: shuffleAll(source, rng), noticed: true }
  }
  const next = state.index + 1
  if (next >= state.questions.length) return { ...state, status: 'won', index: state.index }
  return { ...state, index: next }
}

export function trialProgress(state: TrialState): string {
  return progressLabel(state.index + 1, state.questions.length)
}

/* ---------- Lucia's game: never wins ---------- */

export interface LuciaPlaying {
  readonly status: 'playing'
  readonly index: number
  readonly total: number
  /** Her reply to the previous answer, or null before the first answer. */
  readonly reply: string | null
}

export interface LuciaAltar {
  readonly status: 'altar'
  readonly total: number
  readonly reply: string
  readonly label: string
  readonly note: string
  readonly button: string
}

/** There is deliberately no 'won' member. */
export type LuciaState = LuciaPlaying | LuciaAltar

export function createLucia(
  questions: readonly TrialQuestion[] = LUCIA_QUESTIONS,
): LuciaState {
  return { status: 'playing', index: 0, total: questions.length, reply: null }
}

/** Every answer is met warmly and advances. The last one leads to the altar. */
export function answerLucia(state: LuciaState): LuciaState {
  if (state.status === 'altar') return state
  const next = state.index + 1
  if (next >= state.total) {
    return {
      status: 'altar',
      total: state.total,
      reply: LUCIA_COPY.warm,
      label: progressLabel(state.total + 1, state.total),
      note: LUCIA_COPY.finalNote,
      button: LUCIA_COPY.finalButton,
    }
  }
  return { ...state, index: next, reply: LUCIA_COPY.warm }
}

export function luciaProgress(state: LuciaPlaying): string {
  return progressLabel(state.index + 1, state.total)
}
