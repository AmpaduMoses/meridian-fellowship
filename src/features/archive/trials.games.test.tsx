import { SoundProvider } from './audio/SoundContext'
import { readFileSync } from 'node:fs'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Bulletin } from '../../components/archive/Trial/Bulletin'
import { TrialGame } from '../../components/archive/Trial/TrialGame'
import { INVESTIGATOR_QUESTIONS, LUCIA_QUESTIONS, MARTHA_QUESTIONS } from '../../content/archive/trials'
import type { WinnableTrialQuestion } from '../../content/archive/trials'
import { PANEL_IDS } from './rules/shatteredWindow'
import type { PanelId } from './rules/shatteredWindow'
import { clearProgress } from './progress'
import ArchiveRoutes from './ArchiveRoutes'

// Makes the way-out route reachable by treating the window as whole.
vi.mock('../../components/archive/Shards/ShardsContext', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../components/archive/Shards/ShardsContext')>()
  return {
    ...actual,
    useShards: () => ({ ...actual.useShards(), found: new Set<PanelId>(PANEL_IDS) }),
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
const pathname = () => screen.getByTestId('where').textContent

beforeEach(() => {
  window.sessionStorage.clear()
  window.sessionStorage.setItem('meridian.archive.contentNote', '1')
  window.sessionStorage.setItem('meridian.fullName', 'Test Member')
  clearProgress()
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
afterEach(() => clearProgress())

// The h2 starts with the question number (e.g. 3. Question text).
const questionText = (heading: HTMLElement) => (heading.textContent ?? '').replace(/^\d+\.\s*/, '')

const correctOption = (list: readonly WinnableTrialQuestion[]) => {
  const heading = screen.getByRole('heading', { level: 2 })
  const q = list.find((m) => m.question === questionText(heading))
  if (!q) throw new Error('unknown question')
  return q.options[q.correct] as string
}
const wrongOption = (list: readonly WinnableTrialQuestion[]) => {
  const heading = screen.getByRole('heading', { level: 2 })
  const q = list.find((m) => m.question === questionText(heading))
  if (!q) throw new Error('unknown question')
  return q.options.find((_, i) => i !== q.correct) as string
}

describe('back control on each game screen', () => {
  it.each(['martha', 'investigator', 'lucia'])('%s: click returns to the doors', async (id) => {
    const user = userEvent.setup()
    renderAt(`/antimeridian/way-out/${id}`)
    const back = await screen.findByRole('button', { name: /back to the doors/i }, { timeout: 15000 })
    await user.click(back)
    await vi.waitFor(() => expect(pathname()).toBe('/antimeridian/way-out'), { timeout: 10000 })
  })
})

describe('Martha and Lucia progress', () => {
  it('Martha resets to question 1 on remount', async () => {
    const user = userEvent.setup()
    const first = renderAt('/antimeridian/way-out/martha')
    await screen.findByText('Question 1 of 6', undefined, { timeout: 15000 })
    await user.click(screen.getByRole('button', { name: correctOption(MARTHA_QUESTIONS) }))
    await screen.findByText('Question 2 of 6')
    first.unmount()
    renderAt('/antimeridian/way-out/martha')
    expect(await screen.findByText('Question 1 of 6', undefined, { timeout: 15000 })).toBeInTheDocument()
  })

  it('Lucia keeps no progress', async () => {
    const user = userEvent.setup()
    const first = renderAt('/antimeridian/way-out/lucia')
    await user.click(await screen.findByRole('button', { name: 'Begin' }, { timeout: 15000 }))
    await screen.findByText('Question 1 of 6')
    await user.click(within(screen.getByRole('group')).getAllByRole('button')[0] as HTMLElement)
    await screen.findByText('Question 2 of 6')
    first.unmount()
    renderAt('/antimeridian/way-out/lucia')
    // Remounting returns to the warning card, not to a question.
    await user.click(await screen.findByRole('button', { name: 'Begin' }, { timeout: 15000 }))
    expect(await screen.findByText('Question 1 of 6')).toBeInTheDocument()
    expect(window.sessionStorage.getItem('meridian.archive.progress')).toBeNull()
  })
})

describe('dread line and restart', () => {
  it('shows the dread line on question 3, a wrong answer advances, and the third wrong fails', async () => {
    const user = userEvent.setup()
    renderAt('/antimeridian/way-out/martha')
    await screen.findByText('Question 1 of 6', undefined, { timeout: 15000 })
    expect(screen.queryByText('Ji-hyun has looked up from his hymn book.')).not.toBeInTheDocument()
    for (let i = 0; i < 2; i++) {
      await user.click(screen.getByRole('button', { name: correctOption(MARTHA_QUESTIONS) }))
    }
    await screen.findByText('Question 3 of 6')
    expect(screen.getByText('Ji-hyun has looked up from his hymn book.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: wrongOption(MARTHA_QUESTIONS) }))
    expect(screen.getByText('Wrong. Ji-hyun has noticed you.')).toBeInTheDocument()
    expect(screen.getByText('Question 4 of 6')).toBeInTheDocument()
    expect(screen.getByText('Someone is on the stairs.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: wrongOption(MARTHA_QUESTIONS) }))
    await user.click(screen.getByRole('button', { name: wrongOption(MARTHA_QUESTIONS) }))
    expect(screen.getByText('Ji-hyun has found you.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Start again' }))
    expect(screen.getByText('Question 1 of 6')).toBeInTheDocument()
    expect(screen.queryByText('Someone is on the stairs.')).not.toBeInTheDocument()
  })

  it('investigator: the third wrong answer fails, and starting again returns to question 1 with no dread line', async () => {
    const user = userEvent.setup()
    renderAt('/antimeridian/way-out/investigator')
    await screen.findByText('Question 1 of 6', undefined, { timeout: 15000 })
    for (let i = 0; i < 2; i++) {
      await user.click(screen.getByRole('button', { name: correctOption(INVESTIGATOR_QUESTIONS) }))
    }
    await screen.findByText('Question 3 of 6')
    expect(screen.getByText('Note: the corridor lamp just went out.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: wrongOption(INVESTIGATOR_QUESTIONS) }))
    expect(screen.getByText('Incorrect. A page is missing now.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: wrongOption(INVESTIGATOR_QUESTIONS) }))
    await user.click(screen.getByRole('button', { name: wrongOption(INVESTIGATOR_QUESTIONS) }))
    expect(screen.getByText(/Pastor Elias has closed the file/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Start again' }))
    expect(screen.getByText('Question 1 of 6')).toBeInTheDocument()
    expect(screen.queryByText('Note: the corridor lamp just went out.')).not.toBeInTheDocument()
  })
})

describe('Bulletin', () => {
  it('shows Q-03 for the investigator on question 3 and hides ornaments from assistive tech', () => {
    const { container } = render(<Bulletin owner="investigator" number={3} />)
    expect(screen.getByText('Q-03')).toBeInTheDocument()
    const ornaments = container.querySelectorAll('.am-bulletin__ornament')
    expect(ornaments.length).toBeGreaterThan(0)
    ornaments.forEach((o) => expect(o).toHaveAttribute('aria-hidden', 'true'))
  })

  it.each(['lucia', 'martha'] as const)('%s ornament is aria-hidden', (owner) => {
    const { container } = render(<Bulletin owner={owner} number={3} />)
    const ornaments = container.querySelectorAll('.am-bulletin__ornament')
    expect(ornaments.length).toBeGreaterThan(0)
    ornaments.forEach((o) => expect(o).toHaveAttribute('aria-hidden', 'true'))
  })
})

describe('TrialGame blood images', () => {
  const renderGame = (owner: 'lucia' | 'martha' | 'investigator') =>
    render(
      <TrialGame
        owner={owner}
        progress="Question 1 of 6"
        question="Q?"
        options={['a', 'b', 'c', 'd']}
        onAnswer={() => undefined}
        questionNumber={1}
        total={6}
        onBack={() => undefined}
      />,
    )
  it.each([
    ['lucia', 4],
    ['martha', 0],
    ['investigator', 2],
  ] as const)('%s renders %i blood images', (owner, count) => {
    const { container } = renderGame(owner)
    expect(container.querySelectorAll('img.am-blood')).toHaveLength(count)
  })
})

describe("Lucia's questions", () => {
  it('has no correct option', () => {
    expect(LUCIA_QUESTIONS.length).toBeGreaterThan(0)
    for (const q of LUCIA_QUESTIONS) expect(q.correct).toBeUndefined()
  })
})

describe('option size', () => {
  it('options are at least 44px high and not fixed width', () => {
    const css = readFileSync('src/components/archive/Trial/TrialGame.css', 'utf8')
    const rule = /\.am-root \.am-trial__option\s*\{([^}]*)\}/.exec(css)
    expect(rule).not.toBeNull()
    expect(rule?.[1]).toMatch(/min-height:\s*44px/)
    expect(rule?.[1]).toMatch(/width:\s*100%/)
  })
})
