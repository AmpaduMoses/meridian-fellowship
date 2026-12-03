import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { MARTHA_CLUES, MARTHA_PAGE_COPY } from '../../../content/archive/marthaClues'
import { SoundProvider } from '../../../features/archive/audio/SoundContext'
import { MemberProvider } from '../Member/MemberContext'
import { PageShell } from '../PageShell/PageShell'
import { SHARDS_STORAGE_KEY, ShardsProvider } from './ShardsContext'

function setup(found: string[] = []) {
  if (found.length > 0) window.sessionStorage.setItem(SHARDS_STORAGE_KEY, JSON.stringify(found))
  const view = render(
    <MemoryRouter initialEntries={['/antimeridian']}>
      <SoundProvider>
        <MemberProvider seedName="Ada Lovelace" seedJoinedAt={new Date('2026-12-01T00:51:00')}>
          <ShardsProvider>
            <PageShell>
              <p>page body</p>
            </PageShell>
          </ShardsProvider>
        </MemberProvider>
      </SoundProvider>
    </MemoryRouter>,
  )
  const user = {
    click: (el: HTMLElement) => {
      act(() => el.focus())
      fireEvent.click(el)
    },
    escape: () => fireEvent.keyDown(document.activeElement ?? document.body, { key: 'Escape' }),
  }
  return { view, user }
}

const tab = () => screen.getByRole('button', { name: MARTHA_PAGE_COPY.tabLabel })
const tick = (ms: number) => act(() => void vi.advanceTimersByTime(ms))

describe('MarthaPage', () => {
  beforeEach(() => {
    window.sessionStorage.clear()
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
    window.sessionStorage.clear()
  })

  it('is a dialog with an accessible name, with no blood asset inside', () => {
    const { user } = setup()
    user.click(tab())
    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAccessibleName(MARTHA_PAGE_COPY.title)
    expect(dialog.querySelector('img')).toBeNull()
    expect(dialog.querySelector('[class*="blood"]')).toBeNull()
  })

  it('"Another hint" is disabled at 59s and enabled at 60s', () => {
    const { user } = setup()
    user.click(tab())
    const dialog = screen.getByRole('dialog')
    const hints = () => within(dialog).getAllByRole('button', { name: MARTHA_PAGE_COPY.hintLabel })
    expect(hints()).toHaveLength(MARTHA_CLUES.length)
    tick(59_000)
    for (const b of hints()) expect(b).toBeDisabled()
    tick(1_000)
    for (const b of hints()) expect(b).toBeEnabled()
  })

  it('"Show me" is enabled 60s after the nudge appears', () => {
    const { user } = setup()
    user.click(tab())
    const dialog = screen.getByRole('dialog')
    tick(60_000)
    user.click(within(dialog).getAllByRole('button', { name: MARTHA_PAGE_COPY.hintLabel })[0])
    expect(within(dialog).getByText(MARTHA_CLUES[0].nudge)).toBeInTheDocument()
    const show = () => within(dialog).getByRole('button', { name: MARTHA_PAGE_COPY.showLabel })
    expect(show()).toBeDisabled()
    tick(59_000)
    expect(show()).toBeDisabled()
    tick(1_000)
    expect(show()).toBeEnabled()
  })

  it('lists all six shard names, crossed through when found', () => {
    const { user } = setup(MARTHA_CLUES.map((c) => c.id))
    user.click(tab())
    const dialog = screen.getByRole('dialog')
    for (const clue of MARTHA_CLUES) {
      const name = within(dialog).getByText(clue.name)
      expect(name.tagName).toBe('S')
    }
    expect(dialog.querySelectorAll('s')).toHaveLength(6)
    expect(within(dialog).queryByRole('button', { name: MARTHA_PAGE_COPY.hintLabel })).toBeNull()
  })

  it('crosses through only the found shard and keeps the others as riddles', () => {
    const { user } = setup(['the-wolf'])
    user.click(tab())
    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getByText('The Wolf').tagName).toBe('S')
    expect(within(dialog).queryByText(MARTHA_CLUES[0].riddle)).toBeNull()
    expect(within(dialog).getByText(MARTHA_CLUES[1].riddle)).toBeInTheDocument()
    expect(dialog.querySelectorAll('s')).toHaveLength(1)
  })

  it('Escape closes it and returns focus to the tab', () => {
    const { user } = setup()
    user.click(tab())
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    user.escape()
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(tab()).toHaveFocus()
  })

  it('Escape returns focus to the shard counter when opened from it', () => {
    const { user } = setup()
    const counter = screen.getByRole('button', { name: new RegExp(MARTHA_PAGE_COPY.openAriaLabel) })
    user.click(counter)
    user.escape()
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(counter).toHaveFocus()
  })
})
