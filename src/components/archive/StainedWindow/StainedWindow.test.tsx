import { readFileSync } from 'node:fs'
import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { WINDOW_SHARDS } from '../../../content/archive/windowShards'
import { PANEL_IDS } from '../../../features/archive/rules/shatteredWindow'
import { StainedWindow } from './StainedWindow'

describe('window shard placements', () => {
  it('match public/images/shards/shard-positions.json exactly', () => {
    const json: unknown = JSON.parse(readFileSync('public/images/shards/shard-positions.json', 'utf8'))
    expect(WINDOW_SHARDS).toEqual(json)
  })
})

describe('StainedWindow', () => {
  const shard = (c: HTMLElement, id: string) => c.querySelector(`[data-shard="${id}"]`)

  it('shows only recovered shards and describes the state', () => {
    const { container, getByRole } = render(
      <StainedWindow found={new Set(['the-wolf', 'the-kiss'])} restored={false} />,
    )
    expect(getByRole('img').getAttribute('aria-label')).toContain('2 of 6 panels restored')
    expect(shard(container, 'the-wolf')?.getAttribute('data-on')).toBe('true')
    expect(shard(container, 'the-denial')?.getAttribute('data-on')).toBe('false')
    expect(shard(container, 'the-wolf')?.getAttribute('aria-hidden')).toBe('true')
    expect(shard(container, 'the-wolf')?.getAttribute('style')).toContain('left: 5.752%')
    expect(container.querySelector('.am-sw__light')?.getAttribute('data-on')).toBe('false')
  })

  it('crossfades to the light image once restored', () => {
    const { container, getByRole } = render(<StainedWindow found={new Set(PANEL_IDS)} restored />)
    expect(getByRole('img').getAttribute('aria-label')).toContain('6 of 6 panels restored')
    const light = container.querySelector('.am-sw__light')
    expect(light?.getAttribute('data-on')).toBe('true')
    expect(light?.getAttribute('src')).toBe('/images/window-light.webp')
  })
})
