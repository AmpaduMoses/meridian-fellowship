import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Logo } from '../Logo/Logo'
import { Pentagram } from './Atmosphere'
import { EyeOfProvidence } from './Ornaments/EyeOfProvidence'
import { InvertedCross } from './Ornaments/InvertedCross'
import { Sigil } from './Ornaments/Sigil'
import { pentagramVertices } from './PentagramLoader/pentagram'

const numbers = (d: string): number[] => (d.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number)

describe('symbol orientation', () => {
  it('eye triangle: apex is the single topmost vertex (point up)', () => {
    const { container } = render(<EyeOfProvidence />)
    const d = container.querySelector('[data-shape="triangle"]')?.getAttribute('d') ?? ''
    const [ax, ay, bx, by, cx] = numbers(d)
    // "M ax ay L bx by H cx": apex first, base corners share one y that is lower on screen.
    expect(ay).toBeLessThan(by)
    expect(ax).toBe(0)
    expect(bx).toBeGreaterThan(0)
    expect(cx).toBe(-bx)
  })

  it('eye pupil sits below the apex (eye is upright inside the triangle)', () => {
    const { container } = render(<EyeOfProvidence />)
    const apexY = numbers(container.querySelector('[data-shape="triangle"]')?.getAttribute('d') ?? '')[1]
    const pupil = Number(container.querySelector('circle')?.getAttribute('cy'))
    expect(pupil).toBeGreaterThan(apexY)
  })

  it('pentagram loader geometry: exactly one vertex at the bottom, directly below centre', () => {
    const v = pentagramVertices(50, 50, 40)
    const maxY = Math.max(...v.map((p) => p.y))
    const bottom = v.filter((p) => p.y === maxY)
    expect(bottom).toHaveLength(1)
    expect(bottom[0].x).toBe(50)
    expect(maxY).toBe(90)
    // the other four vertices are higher on screen than the bottom point
    expect(v.filter((p) => p.y < maxY)).toHaveLength(4)
  })

  it('atmosphere pentagram: starts at the single bottom point, apex down', () => {
    const { container } = render(<Pentagram />)
    const d = container.querySelector('path')?.getAttribute('d') ?? ''
    const n = numbers(d)
    const pts: Array<[number, number]> = []
    for (let i = 0; i < n.length; i += 2) pts.push([n[i], n[i + 1]])
    const first = pts[0]
    const others = pts.slice(1, 5)
    expect(first[0]).toBeCloseTo(50, 1)
    expect(first[1]).toBeCloseTo(92, 1)
    for (const p of others) expect(p[1]).toBeLessThan(first[1])
  })

  it('inverted cross: crossbar sits in the lower half, long arm points up', () => {
    const { container } = render(<InvertedCross />)
    const rects = [...container.querySelectorAll('rect')]
    const bar = rects.find((r) => Number(r.getAttribute('width')) > Number(r.getAttribute('height')))
    const stem = rects.find((r) => Number(r.getAttribute('height')) > Number(r.getAttribute('width')))
    const stemTop = Number(stem?.getAttribute('y'))
    const stemH = Number(stem?.getAttribute('height'))
    const barY = Number(bar?.getAttribute('y'))
    expect(barY - stemTop).toBeGreaterThan(stemTop + stemH - barY) // longer arm above the bar
  })

  it('sigil is flipped by default and upright when inverted={false}', () => {
    const flipped = render(<Sigil />).container.querySelector('svg')
    expect(flipped?.getAttribute('data-inverted')).toBe('true')
    expect(flipped?.querySelector('g')?.getAttribute('transform')).toContain('scale(1 -1)')
    const upright = render(<Sigil inverted={false} />).container.querySelector('svg')
    expect(upright?.getAttribute('data-inverted')).toBe('false')
    expect(upright?.querySelector('g')?.getAttribute('transform')).toBeNull()
  })

  it('logo is rotated 180deg only when inverted', () => {
    expect(render(<Logo />).container.querySelector('svg')?.style.transform).toBe('')
    expect(render(<Logo inverted />).container.querySelector('svg')?.style.transform).toBe('rotate(180deg)')
  })
})
