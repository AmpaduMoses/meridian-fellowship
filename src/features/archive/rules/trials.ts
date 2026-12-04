/**
 * Rules for the Way Out trials. Pure: no React, no DOM. Copy lives in
 * src/content/archive/trials.ts (source: docs/escape-games.md).
 *
 * Counts are derived from the data (Lucia 6, Martha 6, investigator 6), so
 * Lucia's final label computes to "Question 7 of 6".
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
  /**
   * Index into `options` of the right answer. Defined as a NON-enumerable property so it
   * never appears in JSON, `Object.keys` or spreads of the state. Only the rules read it;
   * the UI must never show or hint at it.
   */
  readonly correctIndex: number
}

/** Correct answers needed to pass. */
export const PASS_MARK = 4
/** The game is failed on this many wrong answers. */
export const MAX_WRONG = 3

export interface TrialState {
  readonly status: 'playing' | 'passed' | 'failed'
  /** Zero-based index of the current question. */
  readonly index: number
  readonly questions: readonly ShuffledQuestion[]
  /** Wrong answers so far (0 to MAX_WRONG). */
  readonly wrong: number
  /** Right answers so far. */
  readonly correct: number
}

function shuffleQuestion(q: WinnableTrialQuestion, rng: Rng): ShuffledQuestion {
  const order = shuffle(q.options.map((_, i) => i), rng)
  const shuffled = {
    question: q.question,
    options: order.map((i) => q.options[i] as string),
  }
  Object.defineProperty(shuffled, 'correctIndex', {
    value: order.indexOf(q.correct),
    enumerable: false,
  })
  return shuffled as unknown as ShuffledQuestion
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
  return { status: 'playing', index: 0, questions: shuffleAll(source, rng), wrong: 0, correct: 0 }
}

/** "Start again": question 1, freshly shuffled options, counters at zero. */
export function restartTrial(
  source: readonly WinnableTrialQuestion[],
  rng: Rng,
): TrialState {
  return createTrial(source, rng)
}

/**
 * Answers the current question and always moves on. A wrong answer adds to `wrong`;
 * the third wrong answer fails the game at once. After the last question the game is
 * passed with at least PASS_MARK right. A passed or failed game ignores further answers.
 */
export function answerTrial(
  state: TrialState,
  _source: readonly WinnableTrialQuestion[],
  optionIndex: number,
  // Kept for call-site compatibility: answering no longer reshuffles.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _rng: Rng,
): TrialState {
  if (state.status !== 'playing') return state
  const current = state.questions[state.index]
  if (!current) return state
  const right = optionIndex === current.correctIndex
  const wrong = state.wrong + (right ? 0 : 1)
  const correct = state.correct + (right ? 1 : 0)
  if (wrong >= MAX_WRONG) return { ...state, status: 'failed', wrong, correct }
  const next = state.index + 1
  if (next >= state.questions.length) {
    return { ...state, status: correct >= PASS_MARK ? 'passed' : 'failed', wrong, correct }
  }
  return { ...state, index: next, wrong, correct }
}
export function trialProgress(state: TrialState): string {
  return progressLabel(state.index + 1, state.questions.length)
}

/* ---------- Lucia's game: never wins ---------- */

export interface LuciaIntro {
  readonly status: 'intro'
  readonly total: number
}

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
export type LuciaState = LuciaIntro | LuciaPlaying | LuciaAltar

export function createLucia(
  questions: readonly TrialQuestion[] = LUCIA_QUESTIONS,
): LuciaState {
  return { status: 'intro', total: questions.length }
}

/** Starts the questions after her warning card (the Begin button). */
export function beginLucia(state: LuciaState): LuciaState {
  if (state.status !== 'intro') return state
  return { status: 'playing', index: 0, total: state.total, reply: null }
}

/**
 * Every answer advances; her lines start after the fourth (LUCIA_COPY.replies). The last one leads to the altar.
 * On the intro card it acts as Begin.
 */
export function answerLucia(state: LuciaState): LuciaState {
  if (state.status === 'intro') return beginLucia(state)
  if (state.status === 'altar') return state
  const next = state.index + 1
  const reply = LUCIA_COPY.replies[state.index] || null
  if (next >= state.total) {
    return {
      status: 'altar',
      total: state.total,
      reply: reply ?? '',
      label: progressLabel(state.total + 1, state.total),
      note: LUCIA_COPY.finalNote,
      button: LUCIA_COPY.finalButton,
    }
  }
  return { ...state, index: next, reply }
}

export function luciaProgress(state: LuciaPlaying): string {
  return progressLabel(state.index + 1, state.total)
}
