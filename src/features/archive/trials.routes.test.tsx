import { SoundProvider } from './audio/SoundContext'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { LUCIA_COPY, LUCIA_QUESTIONS, MARTHA_QUESTIONS } from '../../content/archive/trials'
import { PANEL_IDS } from './rules/shatteredWindow'
import type { PanelId } from './rules/shatteredWindow'
import { clearProgress, hasProgress, setProgress } from './progress'
import type { ProgressFlag } from './progress'
import ArchiveRoutes from './ArchiveRoutes'

// Lets a test force the recovered shards; otherwise the real provider value is used.
const forced: { found: ReadonlySet<PanelId> | null } = { found: null }

vi.mock('../../components/archive/Shards/ShardsContext', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../components/archive/Shards/ShardsContext')>()
  return {
    ...actual,
    useShards: () => {
      const real = actual.useShards()
      return forced.found ? { ...real, found: forced.found } : real
    },
  }
})

function Where() {
  return <p data-testid="where">{useLocation().pathname}</p>
}

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Where />
      <Routes>
        <Route path="/antimeridian/*" element={<SoundProvider><ArchiveRoutes /></SoundProvider>} />
      </Routes>
    </MemoryRouter>,
  )
}

// The h2 starts with the question number (e.g. `3. Question text`).
const stripNumber = (text: string | null) => (text ?? '').replace(/^\d+\.\s*/, '')

const pathname = () => screen.getByTestId('where').textContent

beforeEach(() => {
  window.sessionStorage.clear()
  window.sessionStorage.setItem('meridian.archive.contentNote', '1')
  // The Way Out and the trials need the whole window: all six shards.
  window.sessionStorage.setItem('meridian.shards', JSON.stringify(['the-wolf', 'the-last-supper', 'the-kiss', 'the-denial', 'the-trial', 'peters-cross']))
  window.sessionStorage.setItem('meridian.fullName', 'Test Member')
  clearProgress()
  forced.found = null
  window.scrollTo = vi.fn()
  if (!window.matchMedia) {
    window.matchMedia = ((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      addListener: () => undefined,
      removeListener: () => undefined,
      dispatchEvent: () => false,
    })) as unknown as typeof window.matchMedia
  }
})

afterEach(() => {
  clearProgress()
  forced.found = null
})

// The Way Out and the trials need the whole window: all six shards in storage.
function storeWholeWindow() {
  window.sessionStorage.setItem('meridian.shards', JSON.stringify([...PANEL_IDS]))
}
const GUARDED: ReadonlyArray<readonly [string, ProgressFlag]> = [
  ['/antimeridian/mirror-room', 'trialWon'],
  ['/antimeridian/daylight', 'mirrorPassed'],
  ['/antimeridian/kept', 'riteDone'],
]

describe('route guards', () => {
  it.each(GUARDED)('%s redirects to the archive home while the window is not whole', async (path) => {
    renderAt(path)
    await vi.waitFor(() => expect(pathname()).toBe('/antimeridian'), { timeout: 10000 })
  })

  it.each(GUARDED)('%s redirects to the way out when the window is whole', async (path) => {
    forced.found = new Set<PanelId>(PANEL_IDS)
    renderAt(path)
    await vi.waitFor(() => expect(pathname()).toBe('/antimeridian/way-out'), { timeout: 10000 })
  })

  it.each(GUARDED)('%s renders when its flag is set', async (path, flag) => {
    setProgress(flag)
    renderAt(path)
    await screen.findByRole('heading', { level: 1 }, { timeout: 15000 })
    expect(pathname()).toBe(path)
  })
})

describe('Martha trial page', () => {
  const correctFor = (question: string) => {
    const q = MARTHA_QUESTIONS.find((m) => m.question === question)
    if (!q) throw new Error(`unknown question: ${question}`)
    return q.options[q.correct]
  }

  it('a wrong answer shows the notice and moves on to the next question', async () => {
    const user = userEvent.setup()
    renderAt('/antimeridian/way-out/martha')
    const first = await screen.findByRole('heading', { level: 2 })
    expect(screen.getByText('Question 1 of 6')).toBeInTheDocument()

    // Answer question 1 right, question 2 wrong.
    await user.click(screen.getByRole('button', { name: correctFor(stripNumber(first.textContent)) }))
    const second = await screen.findByText('Question 2 of 6')
    expect(second).toBeInTheDocument()
    const q2 = MARTHA_QUESTIONS.find(
      (m) => m.question === stripNumber(screen.getByRole('heading', { level: 2 }).textContent),
    )
    expect(q2).toBeDefined()
    const wrong = q2!.options.find((_, i) => i !== q2!.correct)!
    await user.click(screen.getByRole('button', { name: wrong }))

    expect(screen.getByText('Wrong.')).toBeInTheDocument()
    expect(screen.getByText('Question 3 of 6')).toBeInTheDocument()
    expect(hasProgress('trialWon')).toBe(false)
  })

  it('answering everything correctly opens the door and sets trialWon', async () => {
    const user = userEvent.setup()
    renderAt('/antimeridian/way-out/martha')
    for (let i = 0; i < MARTHA_QUESTIONS.length; i++) {
      const heading = await screen.findByRole('heading', { level: 2 })
      const group = screen.getByRole('group')
      await user.click(within(group).getByRole('button', { name: correctFor(stripNumber(heading.textContent)) }))
    }
    expect(await screen.findByText('The door opens.')).toBeInTheDocument()
    expect(hasProgress('trialWon')).toBe(true)
  })
})

describe("Lucia's trial page", () => {
  it('never opens the door and never sets trialWon', async () => {
    const user = userEvent.setup()
    renderAt('/antimeridian/way-out/lucia')
    await user.click(await screen.findByRole('button', { name: 'Begin' }, { timeout: 15000 }))
    for (let i = 0; i < LUCIA_QUESTIONS.length; i++) {
      await screen.findByText(`Question ${i + 1} of ${LUCIA_QUESTIONS.length}`)
      const group = screen.getByRole('group')
      await user.click(within(group).getAllByRole('button')[0])
      expect(screen.queryByText('The door opens.')).not.toBeInTheDocument()
    }
    expect(await screen.findByText(LUCIA_COPY.finalNote)).toBeInTheDocument()
    expect(screen.getByText('Question 7 of 6')).toBeInTheDocument()
    expect(screen.queryByText('The door opens.')).not.toBeInTheDocument()
    const altar = within(screen.getByRole('main')).getAllByRole('link')
    expect(altar).toHaveLength(1)
    expect(altar[0]).toHaveAttribute('href', '/antimeridian/rituals#rite-of-departure')
    expect(hasProgress('trialWon')).toBe(false)
  })
})
