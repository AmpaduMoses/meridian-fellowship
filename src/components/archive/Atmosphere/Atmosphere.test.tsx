import { readFileSync } from 'node:fs'
import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import {
  BloodDripsBottom,
  BloodDripsTop,
  BloodEdge,
  BloodSplatter,
  CornerSigil,
  EyeTriangle,
  Handprint,
  Pentagram,
  SigilBreak,
} from './index'

const cases: ReadonlyArray<readonly [string, () => React.ReactElement]> = [
  ['BloodDripsTop', () => <BloodDripsTop seed={3} />],
  ['BloodDripsBottom', () => <BloodDripsBottom seed={3} />],
  ['BloodSplatter', () => <BloodSplatter seed={3} />],
  ['BloodEdge', () => <BloodEdge seed={3} />],
  ['Handprint', () => <Handprint />],
  ['Pentagram', () => <Pentagram />],
  ['EyeTriangle', () => <EyeTriangle />],
  ['CornerSigil', () => <CornerSigil />],
  ['SigilBreak', () => <SigilBreak />],
]

describe('Atmosphere components', () => {
  it.each(cases)('%s is aria-hidden, has no bright red and is deterministic', (_name, make) => {
    const a = render(make())
    const root = a.container.firstElementChild as HTMLElement
    expect(root.getAttribute('aria-hidden')).toBe('true')
    expect(root.getAttribute('class')).toContain('am-atmo')
    expect(a.container.innerHTML.toLowerCase()).not.toContain('d4161e')
    const html = a.container.innerHTML
    a.unmount()
    const b = render(make())
    expect(b.container.innerHTML).toBe(html)
  })

  it('stylesheet has no bright red and no animation', () => {
    const css = readFileSync('src/components/archive/Atmosphere/Atmosphere.css', 'utf8').toLowerCase()
    expect(css).not.toContain('d4161e')
    expect(css).not.toContain('animation')
    expect(css).not.toContain('@keyframes')
  })
})
