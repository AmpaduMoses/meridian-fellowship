import { describe, expect, it } from 'vitest'
import fc from 'fast-check'
import {
  INVESTIGATOR_QUESTIONS,
  LUCIA_QUESTIONS,
  MARTHA_QUESTIONS,
} from '../../../content/archive/trials'
import {
  answerLucia,
  answerTrial,
  createLucia,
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
    expect(s.status).toBe('won')
    expect(s.noticed).toBe(false)
  })

  it('restarts at question 1 with noticed after any wrong answer', () => {
    fc.assert(
      fc.property(
        fc.integer(),
        fc.nat({ max: source.length - 1 }),
        fc.integer({ min: 1, max: 3 }),
        (seed, reached, offset) => {
          const rng = seededRng(seed)
          let s = createTrial(source, rng)
          for (let i = 0; i < reached; i++) {
            s = answerTrial(s, source, s.questions[s.index]!.correctIndex, rng)
          }
          const wrong = (s.questions[s.index]!.correctIndex + offset) % 4
          s = answerTrial(s, source, wrong, rng)
          expect(s.status).toBe('playing')
          expect(s.index).toBe(0)
          expect(s.noticed).toBe(true)
          expect(trialProgress(s)).toBe(`Question 1 of ${source.length}`)
        },
      ),
    )
  })
})

describe('question counts', () => {
  it('matches the doc: Lucia 7, Martha 6, investigator 6', () => {
    expect([LUCIA_QUESTIONS.length, MARTHA_QUESTIONS.length, INVESTIGATOR_QUESTIONS.length]).toEqual([7, 6, 6])
  })
})

describe("Lucia's trial", () => {
  it('derives counts from the data and labels the end "Question 8 of 7"', () => {
    let s: LuciaState = createLucia()
    for (let i = 0; i < LUCIA_QUESTIONS.length; i++) {
      expect(s.status).toBe('playing')
      if (s.status === 'playing') {
        expect(luciaProgress(s)).toBe(`Question ${i + 1} of ${LUCIA_QUESTIONS.length}`)
      }
      s = answerLucia(s)
    }
    expect(s.status).toBe('altar')
    if (s.status === 'altar') {
      expect(s.label).toBe('Question 8 of 7')
      expect(s.reply).toBe('Yes\u2026 almost.')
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
