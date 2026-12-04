import { describe, expect, it } from 'vitest'
import fc from 'fast-check'
import {
  INVESTIGATOR_QUESTIONS,
  LUCIA_COPY,
  LUCIA_QUESTIONS,
  MARTHA_QUESTIONS,
} from '../../../content/archive/trials'
import {
  answerLucia,
  answerTrial,
  beginLucia,
  createLucia,
  restartTrial,
  createTrial,
  luciaProgress,
  seededRng,
  shuffle,
  trialProgress,
  type LuciaState,
} from './trials'

const MARTHA_CORRECT = [
  'Sister Lucia Benedetti',
  'A week before they vanished',
  'Foxglove, hemlock and oleander',
  'A small white scar across the left knuckle',
  'Forehead, chest, left, right',
  'Jezebel',
]
const INVESTIGATOR_CORRECT = [
  'Deacon Earl Whitlock',
  'Oluwatosin Akintola',
  'Lake Como',
  'Rev. Silas Crane',
  'The Shepherd himself',
  'He felt unworthy to die as Christ had died',
]

const games = [
  ['Martha', MARTHA_QUESTIONS, MARTHA_CORRECT],
  ['investigator', INVESTIGATOR_QUESTIONS, INVESTIGATOR_CORRECT],
] as const

describe('shuffle', () => {
  it('preserves the multiset of items', () => {
    fc.assert(
      fc.property(fc.array(fc.integer()), fc.integer(), (xs, seed) => {
        const out = shuffle(xs, seededRng(seed))
        expect([...out].sort()).toEqual([...xs].sort())
      }),
    )
  })
})

describe.each(games)('%s trial', (_name, source, expected) => {
  it('has the doc correct answers at the authored positions', () => {
    expect(source.map((q) => q.options[q.correct])).toEqual(expected)
  })

  it('keeps the correct option text after shuffling', () => {
    fc.assert(
      fc.property(fc.integer(), (seed) => {
        const s = createTrial(source, seededRng(seed))
        s.questions.forEach((q, i) => {
          expect(q.options[q.correctIndex]).toBe(expected[i])
          expect([...q.options].sort()).toEqual([...(source[i]?.options ?? [])].sort())
        })
      }),
    )
  })

  it('wins on an all-correct run, with progress labels', () => {
    const rng = seededRng(1)
    let s = createTrial(source, rng)
    const n = source.length
    for (let i = 0; i < n; i++) {
      expect(trialProgress(s)).toBe(`Question ${i + 1} of ${n}`)
      expect(s.status).toBe('playing')
      s = answerTrial(s, source, s.questions[s.index]!.correctIndex, rng)
    }
    expect(s.status).toBe('passed')
    expect(s.correct).toBe(n)
    expect(s.wrong).toBe(0)
  })

  it('restart gives question 1, zero counters and a fresh shuffle', () => {
    const rng = seededRng(5)
    const s = createTrial(source, rng)
    expect(answerTrial(s, source, (s.questions[0]!.correctIndex + 1) % 4, rng).wrong).toBe(1)
    const r = restartTrial(source, rng)
    expect(r.status).toBe('playing')
    expect(r.index).toBe(0)
    expect([r.wrong, r.correct]).toEqual([0, 0])
    const orders = new Set<string>()
    for (let seed = 1; seed <= 10; seed++) {
      orders.add(restartTrial(source, seededRng(seed)).questions[0]!.options.join('|'))
    }
    expect(orders.size).toBeGreaterThan(1)
  })
})

describe('question counts', () => {
  it('matches the doc: six questions in every game', () => {
    expect([LUCIA_QUESTIONS.length, MARTHA_QUESTIONS.length, INVESTIGATOR_QUESTIONS.length]).toEqual([6, 6, 6])
  })
})

describe("Lucia's trial", () => {
  it('starts at an intro card and Begin starts the questions', () => {
    const s = createLucia()
    expect(s.status).toBe('intro')
    expect(beginLucia(s).status).toBe('playing')
  })

  it('derives counts from the data and labels the end "Question 7 of 6"', () => {
    let s: LuciaState = beginLucia(createLucia())
    for (let i = 0; i < LUCIA_QUESTIONS.length; i++) {
      expect(s.status).toBe('playing')
      if (s.status === 'playing') {
        expect(luciaProgress(s)).toBe(`Question ${i + 1} of ${LUCIA_QUESTIONS.length}`)
      }
      s = answerLucia(s)
    }
    expect(s.status).toBe('altar')
    if (s.status === 'altar') {
      expect(s.label).toBe('Question 7 of 6')
      // The sixth reply is silent; the final note speaks instead.
      expect(s.reply).toBe('')
      expect(s.note).toBe(LUCIA_COPY.finalNote)
    }
  })

  it('can never reach won, whatever the answers', () => {
    fc.assert(
      fc.property(fc.array(fc.integer({ min: 0, max: 3 }), { maxLength: 20 }), (answers) => {
        let s: LuciaState = createLucia()
        for (let i = 0; i < answers.length; i++) {
          s = answerLucia(s)
          expect(['playing', 'altar']).toContain(s.status)
          expect(s.status as string).not.toBe('won')
        }
      }),
    )
  })
})

/* ---------- Bug condition exploration (playtest-fixes-batch-b2, task 1) ----------
 * These assert the FIXED behaviour (bugfix.md 2.2, 2.3, 2.7). They are expected to FAIL on unfixed code. */
describe.each(games)('B2 bug condition: %s trial rules', (_name, source) => {
  const wrongIndex = (s: ReturnType<typeof createTrial>) => (s.questions[s.index]!.correctIndex + 1) % 4
  const rightIndex = (s: ReturnType<typeof createTrial>) => s.questions[s.index]!.correctIndex

  it('fails on the third wrong answer in a row, stopping there', () => {
    const rng = seededRng(7)
    let s = createTrial(source, rng)
    for (let i = 0; i < 3; i++) s = answerTrial(s, source, wrongIndex(s), rng)
    expect(s.status as string).toBe('failed')
  })

  it('does not restart at question 1 after a single wrong answer', () => {
    const rng = seededRng(8)
    let s = createTrial(source, rng)
    s = answerTrial(s, source, rightIndex(s), rng)
    s = answerTrial(s, source, rightIndex(s), rng)
    s = answerTrial(s, source, wrongIndex(s), rng)
    expect(s.index).toBe(3)
    expect(s.status).toBe('playing')
  })

  it('passes with 4 right then 2 wrong', () => {
    const rng = seededRng(9)
    let s = createTrial(source, rng)
    for (let i = 0; i < 4; i++) s = answerTrial(s, source, rightIndex(s), rng)
    for (let i = 0; i < 2; i++) s = answerTrial(s, source, wrongIndex(s), rng)
    expect(s.status as string).toBe('passed')
  })

  it('does not expose the correct index in state', () => {
    const s = createTrial(source, seededRng(3))
    const json = JSON.stringify(s)
    expect(json).not.toContain('correctIndex')
    expect(Object.keys(s.questions[0]!)).not.toContain('correctIndex')
  })
})

describe('B2 bug condition: Lucia has six questions', () => {
  it('has 6 questions and ends at "Question 7 of 6"', () => {
    expect(LUCIA_QUESTIONS.length).toBe(6)
    let s: LuciaState = createLucia()
    // Fixed code starts at an 'intro' status; skip it if present.
    if ((s.status as string) === 'intro') s = answerLucia(s)
    for (let i = 0; i < 6; i++) s = answerLucia(s)
    expect(s.status).toBe('altar')
    if (s.status === 'altar') expect(s.label).toBe('Question 7 of 6')
  })
})
