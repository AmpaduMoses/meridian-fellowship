import { SoundProvider } from './audio/SoundContext'
import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App'
import { MARTHA_ENTRIES } from '../../content/archive/correspondence'
import { daylightContent } from '../../content/archive/daylight'
import HomePage from '../../pages/HomePage'
import { ShardsProvider, useShards } from '../../components/archive/Shards/ShardsContext'
import ArchiveRoutes from './ArchiveRoutes'
import { JudgeProvider } from '../judge/JudgeProvider'
import { clearProgress, setProgress } from './progress'
import { isBound, saveSignup, setBound } from '../registration/storage'

const reduced = { value: false }
vi.mock('framer-motion', async (importOriginal) => {
  const actual = await importOriginal<typeof import('framer-motion')>()
  return { ...actual, useReducedMotion: () => reduced.value }
})

function Where() {
  return <p data-testid="where">{useLocation().pathname}</p>
}

function renderArchive(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <JudgeProvider>
      <Where />
      <Routes>
        <Route path="/antimeridian/*" element={<SoundProvider><ArchiveRoutes /></SoundProvider>} />
        <Route path="/" element={<p>church homepage</p>} />
        <Route path="/join" element={<p>join page</p>} />
      </Routes>
      </JudgeProvider>
    </MemoryRouter>,
  )
}

const ANSWERS = {
  fullName: 'Ada Lovelace',
  reason: 'curiosity',
  belonging: 'accepted',
  beyond: 'yes',
  trust: 'earned',
  livesAlone: 'yes',
  emergency: 'no-one',
  notice: 'probably-not',
  bloodType: 'AB',
  ready: 'think-so',
} as const

function join() {
  saveSignup('Ada Lovelace', ANSWERS, new Date('2026-12-01T00:51:00'))
}

// The Way Out, the trials and the later pages need the whole window: all six shards.
function storeWholeWindow() {
  window.sessionStorage.setItem('meridian.shards', JSON.stringify(['the-wolf', 'the-last-supper', 'the-kiss', 'the-denial', 'the-trial', 'peters-cross']))
}
beforeEach(() => {
  window.sessionStorage.clear()
  window.sessionStorage.setItem('meridian.archive.contentNote', '1')
  clearProgress()
  reduced.value = false
  window.scrollTo = vi.fn()
})

afterEach(() => {
  vi.useRealTimers()
})

describe('join first', () => {
  it('sends an unjoined player from any archive route to /join with a calm note', async () => {
    render(
      <MemoryRouter initialEntries={['/antimeridian/writings']}>
        <Where />
        <App />
      </MemoryRouter>,
    )
    await vi.waitFor(() => expect(screen.getByTestId('where')).toHaveTextContent('/join'), { timeout: 10000 })
    expect(screen.getByRole('status')).toHaveTextContent('Membership is required.')
  })

  it('lets judge mode (?demo=1) in without a name, and records nothing', async () => {
    renderArchive('/antimeridian?demo=1')
    await screen.findByRole('heading', { level: 1 }, { timeout: 15000 })
    expect(screen.getByTestId('where')).toHaveTextContent('/antimeridian')
    expect(window.sessionStorage.getItem('meridian.fullName')).toBeNull()
    expect(screen.getByText('You were expected.')).toBeInTheDocument()
  })

  it('lets a joined player in', async () => {
    join()
    renderArchive('/antimeridian/writings')
    await screen.findByRole('heading', { level: 1 }, { timeout: 15000 })
    expect(screen.getByTestId('where')).toHaveTextContent('/antimeridian/writings')
  })
})

describe('small fixes', () => {
  it("Martha's 18 June 1984 entry reads exactly as in docs/lore-files.md", () => {
    const doc = readFileSync(resolve(process.cwd(), 'docs/lore-files.md'), 'utf8')
    const line = doc.split(/\r?\n/).find((l) => l.startsWith('> **18 June 1984.**'))
    expect(line).toBeDefined()
    const expected = (line ?? '').replace('> **18 June 1984.** ', '')
    const entry = MARTHA_ENTRIES.find((e) => e.date === '18 June 1984')
    expect(entry?.text).toBe(expected)
  })

  it('the Daylight page has the St Peter note before "To morning"', async () => {
    join()
    storeWholeWindow()
    setProgress('trialWon')
    setProgress('mirrorPassed')
    const { container } = renderArchive('/antimeridian/daylight')
    const button = await screen.findByRole('button', { name: 'To morning' }, { timeout: 15000 })
    const note = screen.getByText(daylightContent.crossNote)
    expect(daylightContent.crossNote).toBe(
      'A note on the upside-down cross. By tradition, Peter asked to be crucified upside down because he felt unworthy to die as Christ had died. For most of history it has been a symbol of humility. Horror films made it sinister. Meridian stole it.',
    )
    expect(note.compareDocumentPosition(button) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(container).toBeTruthy()
  })
})

describe('the answers in the archive', () => {
  it('greets the player by first name on the archive home', async () => {
    join()
    renderArchive('/antimeridian')
    expect(await screen.findByText('You were expected, Ada.', {}, { timeout: 15000 })).toBeInTheDocument()
  })

  it('fills the initiation record from the answers and adds the read-back lines', async () => {
    join()
    renderArchive('/antimeridian/writings')
    await screen.findByRole('heading', { level: 1 }, { timeout: 15000 })
    const valueOf = (label: string) =>
      screen.getByText(label, { selector: 'dt' }).parentElement?.querySelector('dd')?.textContent
    expect(valueOf('Blood type')).toBe('AB')
    expect(valueOf('Lives alone')).toBe('Yes')
    expect(valueOf('Emergency contact')).toBe('No one')
    expect(valueOf('Would anyone notice')).toBe('Probably not')
    expect(screen.queryByText('[pending]')).toBeNull()
    for (const line of [
      'We accept you exactly as you are. We will make the changes ourselves.',
      'You were right. There are.',
      'We have been earning it since 1906.',
      'Type AB. Noted.',
      'You said yes. They all say yes.',
    ]) {
      expect(screen.getByText(line)).toBeInTheDocument()
    }
  })

  it('keeps [pending] and shows no read-back in judge mode', async () => {
    renderArchive('/antimeridian/writings?demo=1')
    await screen.findByRole('heading', { level: 1 }, { timeout: 15000 })
    expect(screen.getAllByText('[pending]')).toHaveLength(4)
    expect(screen.queryByText('Read back')).toBeNull()
  })

  it('shows the stamped card straight away for a joined player', async () => {
    join()
    const { container } = renderArchive('/antimeridian/membership')
    await screen.findByRole('heading', { level: 1 }, { timeout: 15000 })
    expect(container.querySelector('.am-membership__name')?.textContent).toBe('Ada Lovelace')
    expect(container.querySelector('.am-membership__seal')).not.toBeNull()
    expect(screen.queryByRole('button', { name: 'Issue card' })).toBeNull()
  })
})

describe('the bound ending', () => {
  it('Kept binds the player and "Return to the church" fades to white, then lands on the homepage', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    join()
    setProgress('riteDone')
    const { container } = renderArchive('/antimeridian/kept')
    const button = await screen.findByRole('button', { name: 'Return to the church' }, { timeout: 15000 })
    // setBound runs in a passive effect, which can flush after the button appears under fake timers.
    await vi.waitFor(() => expect(isBound()).toBe(true))
    expect(window.sessionStorage.getItem('meridian.bound')).toBe('true')
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    await user.click(button)
    expect(container.querySelector('.am-kept__white')).toHaveAttribute('data-on', 'true')
    expect(screen.getByTestId('where')).toHaveTextContent('/antimeridian/kept')
    act(() => {
      vi.advanceTimersByTime(1600)
    })
    expect(screen.getByTestId('where')).toHaveTextContent(/^\/$/)
  })

  it('returns the player on its own after 10 seconds', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    join()
    setProgress('riteDone')
    renderArchive('/antimeridian/kept')
    await screen.findByRole('button', { name: 'Return to the church' }, { timeout: 15000 })
    act(() => {
      vi.advanceTimersByTime(9000)
    })
    expect(screen.getByTestId('where')).toHaveTextContent('/antimeridian/kept')
    act(() => {
      vi.advanceTimersByTime(1000 + 1600)
    })
    expect(screen.getByTestId('where')).toHaveTextContent(/^\/$/)
  })

  it('goes straight home with reduced motion', async () => {
    reduced.value = true
    join()
    setProgress('riteDone')
    renderArchive('/antimeridian/kept')
    const user = userEvent.setup()
    await user.click(await screen.findByRole('button', { name: 'Return to the church' }, { timeout: 15000 }))
    expect(screen.getByTestId('where')).toHaveTextContent(/^\/$/)
  })

  function renderHome() {
    return render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    )
  }

  it('changes the homepage: counter, first testimonial and the Vigil seat', () => {
    join()
    setBound(true)
    const { container } = renderHome()
    expect(screen.getByText('114,204')).toBeInTheDocument()
    const first = container.querySelector('.testimonials__card')
    expect(first).toHaveTextContent('Came for one evening · member since tonight')
    expect(first).toHaveTextContent('"I never wanted to leave."')
    expect(first?.querySelector('.testimonials__photo-empty')).toBeNull()
    expect(first?.querySelector('.testimonials__seat img')).toHaveAttribute('src', '/images/testimonial-saved-seat.webp')
    expect(within(first as HTMLElement).getByRole('img', { name: /place card.*Ada/ })).toBeInTheDocument()
    expect(screen.getByText('Your seat is ready, Ada.')).toBeInTheDocument()
  })

  it('shows the Fail_Note after a delay, with a link to The Way Out', () => {
    vi.useFakeTimers()
    join()
    setBound(true)
    renderHome()
    const link = screen.getByRole('link', { name: 'Try another door', hidden: true })
    expect(link).toHaveAttribute('href', '/antimeridian/way-out')
    const note = link.closest('.fail-note')
    expect(note).toHaveAttribute('data-visible', 'false')
    act(() => {
      vi.advanceTimersByTime(4100)
    })
    expect(note).toHaveAttribute('data-visible', 'true')
    expect(screen.getByRole('link', { name: 'Try another door' })).toBeInTheDocument()
  })

  it('leaves the homepage normal for a player who is not bound', () => {
    join()
    const { container } = renderHome()
    expect(screen.getByText('114,204')).toBeInTheDocument()
    expect(container.querySelector('.testimonials__card--bound')).toBeNull()
    expect(screen.queryByText(/Your seat is ready/)).toBeNull()
    expect(container.querySelector('.fail-note')).toBeNull()
  })

  it("scratches through Lucia's door in The Way Out and cannot be opened", async () => {
    join()
    storeWholeWindow()
    setProgress('riteDone')
    setBound(true)
    renderArchive('/antimeridian/way-out')
    const list = await screen.findByRole('list', { name: 'The three doors' }, { timeout: 15000 })
    expect(within(list).queryByRole('link', { name: /The secret way/ })).toBeNull()
    expect(within(list).getByText('Scratched through. This door will not open again.')).toBeInTheDocument()
    expect(within(list).getAllByRole('link')).toHaveLength(2)
  })

  it("redirects a direct visit to Lucia's game back to The Way Out while bound", async () => {
    join()
    storeWholeWindow()
    setProgress('riteDone')
    setBound(true)
    renderArchive('/antimeridian/way-out/lucia')
    await vi.waitFor(() => expect(screen.getByTestId('where')).toHaveTextContent(/^\/antimeridian\/way-out$/), {
      timeout: 15000,
    })
  })

  it("keeps Lucia's door open when the player is not bound", async () => {
    join()
    storeWholeWindow()
    renderArchive('/antimeridian/way-out')
    const list = await screen.findByRole('list', { name: 'The three doors' }, { timeout: 15000 })
    expect(within(list).getAllByRole('link')).toHaveLength(3)
  })

  it('keeps recovered shards when the player leaves the archive and comes back', () => {
    function Finder() {
      const { found, recover } = useShards()
      return (
        <>
          <p data-testid="count">{found.size}</p>
          <button type="button" onClick={() => recover('the-wolf')}>
            find
          </button>
        </>
      )
    }
    const first = render(
      <ShardsProvider>
        <Finder />
      </ShardsProvider>,
    )
    act(() => screen.getByRole('button', { name: 'find' }).click())
    expect(screen.getByTestId('count')).toHaveTextContent('1')
    first.unmount()
    render(
      <ShardsProvider>
        <Finder />
      </ShardsProvider>,
    )
    expect(screen.getByTestId('count')).toHaveTextContent('1')
  })

  it('resets the bound flag when the player passes the Mirror Room', async () => {
    join()
    storeWholeWindow()
    setProgress('riteDone')
    setBound(true)
    setProgress('trialWon')
    const user = userEvent.setup()
    renderArchive('/antimeridian/mirror-room')
    await user.click(await screen.findByRole('button', { name: "I don't have a camera" }, { timeout: 15000 }))
    for (const light of ['Forehead', 'Chest', 'Left', 'Right']) {
      await user.click(screen.getByRole('button', { name: new RegExp(`^${light}`) }))
    }
    await vi.waitFor(() => expect(screen.getByTestId('where')).toHaveTextContent('/antimeridian/daylight'), {
      timeout: 15000,
    })
    expect(isBound()).toBe(false)
  })
})
