/** Progress through the Examination (Door 1). */
export interface ExaminationState {
  /** Zero-based index of the current question. */
  question: number
  /** True after a wrong answer: Ji-hyun has noticed, and the examination restarts. */
  noticed: boolean
  /** True once every question has been answered correctly. */
  passed: boolean
}

/** The state at the start of the Examination. */
export const INITIAL_EXAMINATION: ExaminationState = { question: 0, noticed: false, passed: false }

/**
 * Applies one answer to the Examination.
 * `correctAnswers` holds the correct answer index for each question, in order, so
 * this rule does not depend on question text.
 * - A passed examination, or a question index outside `correctAnswers`, returns the state unchanged.
 * - A wrong answer returns to question 0 with `noticed` set.
 * - A right answer advances; the last right answer sets `passed` and clears `noticed`.
 */
export function answerExamination(
  state: ExaminationState,
  answer: number,
  correctAnswers: readonly number[],
): ExaminationState {
  const correct = correctAnswers[state.question]
  if (correct === undefined || state.passed) return state
  if (answer !== correct) return { question: 0, noticed: true, passed: false }
  const next = state.question + 1
  if (next === correctAnswers.length) return { ...state, passed: true, noticed: false }
  return { question: next, noticed: false, passed: false }
}

/** The three audible rounds of the Bell; the required gesture is always one more than the echoes. */
export const BELL_ECHOES = [2, 3, 4] as const

/** True when `fingers` is the echo count for `round` (zero-based) plus one. */
export function bellAnswer(round: number, fingers: number): boolean {
  const echoes: number | undefined = BELL_ECHOES[round]
  return echoes !== undefined && fingers === echoes + 1
}

/** Progress gained per second of movement while the eye is closed. */
const WATCHERS_RATE = 25

/**
 * Progress (0 to 100) of the Watchers trial.
 * Moving (`held`) while the eye is open resets to 0. Moving while it is closed adds
 * `elapsed` seconds at 25 per second, capped at 100. Otherwise progress is unchanged.
 */
export function watchersProgress(
  progress: number,
  held: boolean,
  eyeOpen: boolean,
  elapsed: number,
): number {
  if (held && eyeOpen) return 0
  if (!held || eyeOpen) return progress
  return Math.min(100, progress + elapsed * WATCHERS_RATE)
}
