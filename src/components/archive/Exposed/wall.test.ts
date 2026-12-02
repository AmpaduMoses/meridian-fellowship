import { describe, expect, it } from 'vitest'
import { PINS, THREADS, type WallPin } from '../../../content/archive/exposed'
import { hubPoint, knotPoint, pinPoint } from './wall'

const pin = (id: WallPin['id']): WallPin => {
  const found = PINS.find((item) => item.id === id)
  if (!found) throw new Error(id)
  return found
}

describe('exposed wall', () => {
  it('has exactly five threads, one per clipping, all ending at the hub', () => {
    expect(THREADS).toHaveLength(5)
    expect(THREADS.map((t) => t.from).sort()).toEqual(['c1931', 'c1958', 'c1983', 'c1984', 'c2009'])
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
})
