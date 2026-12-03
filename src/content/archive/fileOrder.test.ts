import { describe, expect, it } from 'vitest'
import { FILES, fileLabel } from './lore'
import { ALL_ROOMS, NAV_ITEMS, withOpenState } from './shell'

const REQUIRED = [
  ['I', 'Membership'],
  ['II', 'Writings'],
  ['III', 'Rituals'],
  ['IV', 'The Shepherds'],
  ['V', 'The Lightbearers'],
  ['VI', 'Correspondence'],
  ['VII', 'The Exposed'],
  ['VIII', 'The Way Out'],
] as const

describe('File order', () => {
  it('FILES numbers and titles equal the required order', () => {
    expect(FILES.map((f) => [f.file, f.title])).toEqual(REQUIRED.map((r) => [...r]))
    expect(fileLabel('/antimeridian/way-out')).toBe('File VIII')
    expect(fileLabel('/antimeridian/membership')).toBe('File I')
  })

  it('nav and footer derive from FILES, with the footer led by two unnumbered rooms', () => {
    const titles = FILES.map((f) => f.title)
    expect(NAV_ITEMS.map((i) => i.title)).toEqual(titles)
    expect(ALL_ROOMS.map((i) => i.title)).toEqual(['The Window', 'Archives', ...titles])
    expect(NAV_ITEMS.map((i) => i.to)).toEqual(FILES.map((f) => f.to))
  })

  it('File VIII is sealed until six shards are found, then open', () => {
    const wayOut = (items: readonly { to: string; isOpen?: boolean }[]) =>
      items.find((i) => i.to === '/antimeridian/way-out')
    expect(wayOut(NAV_ITEMS)?.isOpen).toBe(false)
    expect(wayOut(withOpenState(NAV_ITEMS, false))?.isOpen).toBe(false)
    expect(wayOut(withOpenState(NAV_ITEMS, true))?.isOpen).toBe(true)
    expect(withOpenState(ALL_ROOMS, true).filter((i) => i.isOpen === false)).toHaveLength(0)
  })
})
