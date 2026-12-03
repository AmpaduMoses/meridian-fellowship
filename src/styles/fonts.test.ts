import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const root = resolve(__dirname, '../..')
const css = readFileSync(resolve(__dirname, 'antimeridian.css'), 'utf8')

describe('self-hosted fonts', () => {
  it('ships the Pirata One woff2 file', () => {
    expect(existsSync(resolve(root, 'public/fonts/PirataOne-Regular.woff2'))).toBe(true)
  })

  it('declares Pirata One with font-display: swap', () => {
    const block = css
      .match(/@font-face\s*{[^}]*}/g)
      ?.find((b) => b.includes('"Pirata One"'))
    expect(block).toBeDefined()
    expect(block).toMatch(/font-display:\s*swap/)
    expect(block).toContain('/fonts/PirataOne-Regular.woff2')
  })

  it('uses Pirata One, Georgia, serif as the motto stack', () => {
    expect(css).toMatch(/--am-font-motto:\s*"Pirata One",\s*Georgia,\s*serif/)
  })
})
