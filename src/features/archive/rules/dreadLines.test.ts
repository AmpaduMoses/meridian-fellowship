import { describe, expect, it } from 'vitest'
import { dreadLine } from './dreadLines'
import type { DreadOwner } from './dreadLines'

const TABLE: ReadonlyArray<readonly [DreadOwner, number, string | null, boolean]> = [
  ['martha', 1, null, false],
  ['martha', 2, null, false],
  ['martha', 3, 'Ji-hyun has looked up from his hymn book.', false],
  ['martha', 4, 'Someone is on the stairs.', false],
  ['martha', 5, 'He is at the end of the corridor. Hurry.', false],
  ['martha', 6, 'HE IS AT THE DOOR.', false],
  ['investigator', 1, null, false],
  ['investigator', 2, null, false],
  ['investigator', 3, 'Note: the corridor lamp just went out.', false],
  ['investigator', 4, 'Someone has been in this file. There is a ring mark on the page.', false],
  ['investigator', 5, 'Pastor Elias is asking where his file has gone.', false],
  ['investigator', 6, 'He is reading over your shoulder.', true],
]

describe('dreadLine', () => {
  it.each(TABLE)('%s question %i', (owner, question, text, stamp) => {
    const result = dreadLine(owner, question)
    if (text === null) expect(result).toBeNull()
    else expect(result).toEqual({ text, stamp })
  })
})
