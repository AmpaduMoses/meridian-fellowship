import { describe, expect, it } from 'vitest'
import { PINS, THREADS, type WallPin } from '../../../content/archive/exposed'
import { cardRect, hubPoint, knotPoint, pinPoint, segmentIntersectsRect } from './wall'

const pin = (id: WallPin['id']): WallPin => {
  const found = PINS.find((item) => item.id === id)
  if (!found) throw new Error(id)
  return found
}

describe('exposed wall', () => {
  it('has five red and three black threads, all ending at the hub', () => {
    expect(THREADS).toHaveLength(8)
    const from = (colour: 'red' | 'black') =>
      THREADS.filter((t) => t.colour === colour).map((t) => t.from).sort()
    expect(from('red')).toEqual(['c1931', 'c1958', 'c1983', 'c1984', 'c2009'])
    expect(from('black')).toEqual(['s1918', 's1967', 's2003'])
    for (const thread of THREADS) expect(thread.to).toBe('sameMan')
  })

  it('places the hub in the horizontal centre of the wall', () => {
    expect(hubPoint(pin('sameMan')).x).toBe(50)
  })

  it('computes the knot below the hub, between the 1984 and 2009 threads', () => {
    const hub = pin('sameMan')
    const knot = knotPoint(hub, pin('c1984'), pin('c2009'))
    expect(knot.y).toBeGreaterThan(hubPoint(hub).y)
    const x1984 = pinPoint(pin('c1984')).x
    const x2009 = pinPoint(pin('c2009')).x
    expect(knot.x).toBeGreaterThan(Math.min(x1984, x2009))
    expect(knot.x).toBeLessThan(Math.max(x1984, x2009))
  })

  it('segmentIntersectsRect detects crossings, misses and touches', () => {
    const rect = { left: 10, top: 10, right: 20, bottom: 20 }
    expect(segmentIntersectsRect({ x: 0, y: 15 }, { x: 30, y: 15 }, rect)).toBe(true)
    expect(segmentIntersectsRect({ x: 0, y: 0 }, { x: 30, y: 30 }, rect)).toBe(true)
    expect(segmentIntersectsRect({ x: 0, y: 0 }, { x: 30, y: 5 }, rect)).toBe(false)
    expect(segmentIntersectsRect({ x: 0, y: 25 }, { x: 8, y: 25 }, rect)).toBe(false)
    expect(segmentIntersectsRect({ x: 15, y: 12 }, { x: 15, y: 18 }, rect)).toBe(true)
  })

  it('no thread crosses another card (0.5% margin)', () => {
    for (const thread of THREADS) {
      const a = pinPoint(pin(thread.from))
      const b = hubPoint(pin(thread.to))
      for (const other of PINS) {
        if (other.id === thread.from || other.id === thread.to) continue
        expect(segmentIntersectsRect(a, b, cardRect(other, 0.5)), `${thread.from} crosses ${other.id}`).toBe(false)
      }
    }
  })

  it('keeps every card inside the wall and no two cards overlap', () => {
    for (const item of PINS) {
      const r = cardRect(item)
      expect(r.left).toBeGreaterThanOrEqual(0)
      expect(r.top).toBeGreaterThanOrEqual(0)
      expect(r.right).toBeLessThanOrEqual(100)
      expect(r.bottom).toBeLessThanOrEqual(100)
    }
    for (const x of PINS) {
      for (const y of PINS) {
        if (x.id >= y.id) continue
        const a = cardRect(x)
        const b = cardRect(y)
        const overlap = a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom
        expect(overlap, `${x.id} overlaps ${y.id}`).toBe(false)
      }
    }
  })})
