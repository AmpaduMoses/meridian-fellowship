import { SoundProvider } from '../archive/audio/SoundContext'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import RevealPage from './RevealPage'
import { buildRevealLines } from './revealLines'
import { saveSignup } from '../registration/storage'

const reduced = { value: false }
vi.mock('framer-motion', async (importOriginal) => {
  const actual = await importOriginal<typeof import('framer-motion')>()
  return { ...actual, useReducedMotion: () => reduced.value }
})

function Where() {
  return <p data-testid="where">{useLocation().pathname}</p>
}

function renderReveal() {
  return render(
    <MemoryRouter initialEntries={['/reveal']}>
      <Where />
      <Routes>
        <Route path="/reveal" element={<SoundProvider><RevealPage /></SoundProvider>} />
        <Route path="/join" element={<p>join page</p>} />
        <Route path="/antimeridian" element={<p>archive</p>} />
      </Routes>
    </MemoryRouter>,
  )
}

const advance = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms)
  })

function setVisibility(state: 'hidden' | 'visible') {
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => state })
  document.dispatchEvent(new Event('visibilitychange'))
}

beforeEach(() => {
  window.sessionStorage.clear()
  reduced.value = false
  saveSignup('Ada Lovelace', { fullName: 'Ada Lovelace', livesAlone: 'yes', notice: 'maybe' })
})

afterEach(() => {
  vi.useRealTimers()
  setVisibility('visible')
})

describe('buildRevealLines', () => {
  it('uses the Isaiah line, the Q6 line, the Q8 line, then the welcome', () => {
    expect(buildRevealLines('Ada', { livesAlone: 'yes', notice: 'probably-not' })).toEqual([
      'I have called thee by thy name, Ada; thou art mine.',
      'You live alone. That makes this so much easier.',
      'You told us nobody would notice. We believe you.',
      'Welcome home, Ada. It is always midnight here.',
    ])
  })

  it('picks the right line for every Q6 and Q8 answer', () => {
    expect(buildRevealLines('Ada', { livesAlone: 'no', notice: 'maybe' })).toEqual([
      'I have called thee by thy name, Ada; thou art mine.',
      "Whoever you live with will be told you've gone away.",
      "Maybe. We'll make sure of it.",
      'Welcome home, Ada. It is always midnight here.',
    ])
    expect(buildRevealLines('Ada', { livesAlone: 'yes', notice: 'of-course' })[2]).toBe(
      "They'll notice for a while.",
    )
  })

  it('skips lines for unanswered questions', () => {
    expect(buildRevealLines('Ada', undefined)).toHaveLength(2)
  })
})

describe('the Reveal', () => {
  it('sends a player who has not joined back to /join', () => {
    window.sessionStorage.clear()
    renderReveal()
    expect(screen.getByText('join page')).toBeInTheDocument()
  })

  it('starts with "You\'re almost home." and an Accept cross; Accept is the only way forward', () => {
    renderReveal()
    expect(screen.getByRole('heading', { level: 1, name: "You're almost home." })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Accept' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Enter' })).toBeNull()
    // The only other button is the always-visible sound toggle (Requirement 15.2).
    expect(
      screen.getAllByRole('button').filter((b) => b.getAttribute('aria-label') !== 'Toggle sound'),
    ).toHaveLength(1)
  })

  it('flips the cross and logo, runs the loader, then shows four lines and the card', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    const { container } = renderReveal()
    const cross = container.querySelector('.reveal__cross--spin')
    expect(cross).toHaveAttribute('data-flipped', 'false')
    expect(container.querySelector<SVGElement>('.reveal__logo svg')?.style.transform).toBe('')

    await user.click(screen.getByRole('button', { name: 'Accept' }))
    expect(cross).toHaveAttribute('data-flipped', 'true')
    expect(container.querySelector<SVGElement>('.reveal__logo svg')?.style.transform).toBe('rotate(180deg)')
    expect(container.querySelector('.reveal')).toHaveAttribute('data-drained', 'true')

    advance(2000)
    expect(screen.getByRole('status', { name: 'Processing your initiation…' })).toBeInTheDocument()
    expect(screen.queryByText(/thou art mine/)).toBeNull()

    advance(2000)
    advance(10)
    expect(screen.getByText('I have called thee by thy name, Ada; thou art mine.')).toBeInTheDocument()
    expect(screen.queryByText('You live alone. That makes this so much easier.')).toBeNull()

    advance(1500)
    expect(screen.getByText('You live alone. That makes this so much easier.')).toBeInTheDocument()
    expect(screen.queryByText("Maybe. We'll make sure of it.")).toBeNull()

    advance(1500)
    expect(screen.getByText("Maybe. We'll make sure of it.")).toBeInTheDocument()

    advance(1500)
    expect(screen.getByText('Welcome home, Ada. It is always midnight here.')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Enter' })).toBeNull()

    advance(1500)
    const enter = screen.getByRole('link', { name: 'Enter' })
    expect(enter).toHaveAttribute('href', '/antimeridian')
    expect(container.querySelector('.am-membership__name')?.textContent).toBe('Ada Lovelace')
    expect(container.querySelector('.am-membership__seal')).not.toBeNull()
  })

  it('titles the tab "Nobody would notice, Ada." when the player leaves after the reveal', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    renderReveal()
    document.title = 'Welcome'
    setVisibility('hidden')
    expect(document.title).toBe('Welcome')
    setVisibility('visible')

    await user.click(screen.getByRole('button', { name: 'Accept' }))
    advance(2000)
    advance(2000)
    advance(10)
    setVisibility('hidden')
    expect(document.title).toBe('Nobody would notice, Ada.')
    setVisibility('visible')
    expect(document.title).toBe('Welcome')
  })

  it('uses a crossfade instead of a spin with reduced motion', async () => {
    reduced.value = true
    const user = userEvent.setup()
    const { container } = renderReveal()
    expect(container.querySelector('.reveal__cross--spin')).toBeNull()
    const layers = container.querySelectorAll('.reveal__cross-layer')
    expect(layers).toHaveLength(2)
    expect(layers[0]).toHaveAttribute('data-visible', 'true')
    await user.click(screen.getByRole('button', { name: 'Accept' }))
    expect(layers[1]).toHaveAttribute('data-visible', 'true')
    expect(container.querySelector('.reveal__logo--flip')).toBeNull()
  })
})
