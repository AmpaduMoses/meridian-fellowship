import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { MemberProvider } from '../../components/archive/Member/MemberContext'
import { SHARDS_STORAGE_KEY, ShardsProvider } from '../../components/archive/Shards/ShardsContext'
import { CASE_CARDS, CLIPPINGS, THREAD_KNOT } from '../../content/archive/exposed'
import { SoundProvider } from '../../features/archive/audio/SoundContext'
import ExposedPage from './ExposedPage'

function setup() {
  const view = render(
    <MemoryRouter initialEntries={['/antimeridian/exposed']}>
      <SoundProvider>
        <MemberProvider seedName="Ada Lovelace" seedJoinedAt={new Date('2026-12-01T00:51:00')}>
          <ShardsProvider>
            <ExposedPage />
          </ShardsProvider>
        </MemberProvider>
      </SoundProvider>
    </MemoryRouter>,
  )
  return { view, user: userEvent.setup() }
}

const scanButtons = () => screen.getAllByRole('button', { name: /.*/ }).filter((b) => b.hasAttribute('aria-haspopup'))
const dialog = () => screen.queryByRole('dialog')

describe('ExposedPage case cards', () => {
  beforeEach(() => window.sessionStorage.clear())

  it('opens on click as a named dialog', async () => {
    const { user } = setup()
    const opener = scanButtons()[0]
    await user.click(opener)
    const open = screen.getByRole('dialog')
    expect(open).toHaveAccessibleName()
    expect(open.getAttribute('aria-labelledby')).toBeTruthy()
  })

  it('opens on Enter', async () => {
    const { user } = setup()
    const opener = scanButtons()[0]
    opener.focus()
    await user.keyboard('{Enter}')
    expect(dialog()).not.toBeNull()
  })

  it('shows only one card at a time', async () => {
    const { user } = setup()
    const openers = scanButtons()
    await user.click(openers[0])
    expect(screen.getAllByRole('dialog')).toHaveLength(1)
    await user.keyboard('{Escape}')
    await user.click(openers[1])
    expect(screen.getAllByRole('dialog')).toHaveLength(1)
  })

  it('closes on Escape and restores focus to the opener', async () => {
    const { user } = setup()
    const opener = scanButtons()[0]
    await user.click(opener)
    expect(dialog()).not.toBeNull()
    await user.keyboard('{Escape}')
    expect(dialog()).toBeNull()
    expect(opener).toHaveFocus()
  })

  it('has no blood assets inside an open card', async () => {
    const { user } = setup()
    for (const opener of scanButtons().slice(0, 4)) {
      await user.click(opener)
      const open = screen.getByRole('dialog')
      expect(open.querySelector('.am-blood')).toBeNull()
      await user.keyboard('{Escape}')
    }
    expect(CASE_CARDS.length).toBeGreaterThan(0)
  })

  it('gives the 1931 and 1984 Gazette clippings a blood asset', () => {
    setup()
    for (const id of ['c1931', 'c1984'] as const) {
      const clipping = CLIPPINGS.find((item) => item.id === id)
      if (!clipping) throw new Error(id)
      const article = screen.getByRole('heading', { name: clipping.headline }).closest('article')
      expect(article, id).not.toBeNull()
      expect(article?.querySelector('img.am-blood'), id).not.toBeNull()
    }
  })

  it('awards the-trial when the thread knot is activated', async () => {
    const { user } = setup()
    expect(window.sessionStorage.getItem(SHARDS_STORAGE_KEY)).toBeNull()
    await user.click(screen.getByRole('button', { name: THREAD_KNOT.label }))
    expect(JSON.parse(window.sessionStorage.getItem(SHARDS_STORAGE_KEY) ?? '[]')).toContain('the-trial')
    expect(screen.getByRole('button', { name: THREAD_KNOT.labelRecovered })).toBeTruthy()
    expect(within(document.body).queryByRole('dialog')).toBeNull()
  })
})
