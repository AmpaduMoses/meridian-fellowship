import { SoundProvider } from '../../features/archive/audio/SoundContext'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import ArchiveRoutes from '../../features/archive/ArchiveRoutes'
import { JudgeProvider } from '../../features/judge/JudgeProvider'

function mockMatchMedia(reduced: boolean) {
  window.matchMedia = ((query: string) => ({
    matches: reduced && query.includes('prefers-reduced-motion'),
    media: query,
    onchange: null,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    addListener: () => undefined,
    removeListener: () => undefined,
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia
}

function renderCard() {
  return render(
    <MemoryRouter initialEntries={['/antimeridian/membership?demo=1']}>
      <JudgeProvider>
      <Routes>
        <Route path="/antimeridian/*" element={<SoundProvider><ArchiveRoutes /></SoundProvider>} />
      </Routes>
      </JudgeProvider>
    </MemoryRouter>,
  )
}

beforeEach(() => {
  window.sessionStorage.clear()
  window.sessionStorage.setItem('meridian.archive.contentNote', '1')
  window.scrollTo = vi.fn()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('MembershipPage card', () => {
  it('shows [unrecorded] and no default name when none is given', async () => {
    mockMatchMedia(false)
    const { container } = renderCard()
    await screen.findByRole('heading', { level: 1 }, { timeout: 15000 })
    expect(container.querySelector('.am-membership__name')?.textContent).toBe('[unrecorded]')
    expect(container.textContent).not.toContain('Sarah Collins')
    expect(container.querySelector('.am-membership__seal')).toBeNull()
    expect(container.textContent).toContain('Member No. 114204')
  })

  it('shows the seal without drop under reduced motion, as a sibling of the text blocks', async () => {
    mockMatchMedia(true)
    const user = userEvent.setup()
    const { container } = renderCard()
    const input = await screen.findByLabelText('Full name', undefined, { timeout: 15000 })
    await user.type(input, 'Ada Test')
    await user.click(screen.getByRole('button', { name: 'Issue card' }))
    const seal = container.querySelector('.am-membership__seal')
    expect(seal).not.toBeNull()
    expect(seal?.textContent).toBe('Bound')
    const name = container.querySelector('.am-membership__name')
    expect(name?.textContent).toBe('Ada Test')
    expect(seal?.contains(name)).toBe(false)
    expect(container.querySelector('.am-membership__ident')?.contains(seal)).toBe(false)
    expect(container.querySelector('.am-membership__card-foot')?.contains(seal)).toBe(false)
  })
})
