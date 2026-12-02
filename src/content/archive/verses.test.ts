import { describe, expect, it } from 'vitest'
import { VERSES, type VerseKey } from './verses'
import { VERSES_FIXTURE } from './verses.fixture'

// Requirement 15.11: exact KJV text for Ruth 1:16-17.
const RUTH_1_16_17 =
  'And Ruth said, Intreat me not to leave thee, or to return from following after thee: for whither thou goest, I will go; and where thou lodgest, I will lodge: thy people shall be my people, and thy God my God: Where thou diest, will I die, and there will I be buried: the LORD do so to me, and more also, if ought but death part thee and me.'

describe('archive VERSES', () => {
  it('has the same keys as the fixture', () => {
    expect(Object.keys(VERSES).sort()).toEqual(Object.keys(VERSES_FIXTURE).sort())
  })

  it.each(Object.keys(VERSES_FIXTURE) as VerseKey[])(
    '%s matches the fixture character for character',
    (key) => {
      expect(VERSES[key].reference).toBe(VERSES_FIXTURE[key].reference)
      expect(VERSES[key].text).toBe(VERSES_FIXTURE[key].text)
    },
  )

  it('Ruth 1:16-17 equals the exact Requirement 15.11 string', () => {
    expect(VERSES.ruth1_16.reference).toBe('Ruth 1:16-17')
    expect(VERSES.ruth1_16.text).toBe(RUTH_1_16_17)
  })
})
