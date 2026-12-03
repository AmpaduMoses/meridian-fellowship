import { describe, expect, it } from 'vitest'
import { dreadLine } from './dreadLines'
import type { DreadOwner } from './dreadLines'

const TABLE: ReadonlyArray<readonly [DreadOwner, number, string | null, boolean]> = [
  ['martha', 1, null, false],
  ['martha', 2, null, false],
  ['martha', 3, "You're being watched.", false],
  ['martha', 4, 'Someone is on the stairs.', false],
  ['martha', 5, 'Hurry.', false],
  ['martha', 6, 'HURRY.', false],
  ['investigator', 1, null, false],
  ['investigator', 2, null, false],
  ['investigator', 3, 'Note: the corridor lamp just went out.', false],
  ['investigator', 4, 'Someone has been in this file.', false],
  ['investigator', 5, 'Finish it.', false],
  ['investigator', 6, 'Now.', true],
]

describe('dreadLine', () => {
  it.each(TABLE)('%s question %i', (owner, question, text, stamp) => {
    const result = dreadLine(owner, question)
    if (text === null) expect(result).toBeNull()
    else expect(result).toEqual({ text, stamp })
  })
})
