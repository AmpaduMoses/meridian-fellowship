import { SoundProvider } from '../../features/archive/audio/SoundContext'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { WARNING_SIGNS } from '../../content/archive/daylight'
import { A11Y_LABELS } from '../../content/archive/shell'
import ArchiveRoutes from '../../features/archive/ArchiveRoutes'
import { clearProgress, setProgress } from '../../features/archive/progress'
import { saveSignup } from '../../features/registration/storage'

// Reduced motion makes "To morning" navigate at once, so no fade timer is involved.
vi.mock('framer-motion', async (importOriginal) => {
  const actual = await importOriginal<typeof import('framer-motion')>()
  return { ...actual, useReducedMotion: () => true }
})

function Where() {
  return <p data-testid="where">{useLocation().pathname}</p>
}

function renderArchive(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Where />
      <Routes>
        <Route path="/antimeridian/*" element={<SoundProvider><ArchiveRoutes /></SoundProvider>} />
        <Route path="/" element={<p>church homepage</p>} />
        <Route path="/join" element={<p>join page</p>} />
      </Routes>
    </MemoryRouter>,
  )
}

beforeEach(() => {
  window.sessionStorage.clear()
  window.sessionStorage.setItem('meridian.archive.contentNote', '1')
  // The Way Out and the trials need the whole window: all six shards.
  window.sessionStorage.setItem('meridian.shards', JSON.stringify(['the-wolf', 'the-last-supper', 'the-kiss', 'the-denial', 'the-trial', 'peters-cross']))
  clearProgress()
  window.scrollTo = vi.fn()
  saveSignup(
    'Ada Lovelace',
    {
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
    },
    new Date('2026-12-01T00:51:00'),
  )
})

describe('Daylight page', () => {
  it('has no sound toggle and no Escape control', async () => {
    setProgress('trialWon')
    setProgress('mirrorPassed')
    renderArchive('/antimeridian/daylight')
    await screen.findByRole('button', { name: 'To morning' }, { timeout: 15000 })
    expect(screen.queryByRole('button', { name: A11Y_LABELS.soundToggleAction })).toBeNull()
    expect(screen.queryByRole('button', { name: A11Y_LABELS.escape })).toBeNull()
  })

  it('"To morning" navigates to / and ends the run', async () => {
    setProgress('trialWon')
    setProgress('mirrorPassed')
    renderArchive('/antimeridian/daylight')
    await userEvent.click(await screen.findByRole('button', { name: 'To morning' }, { timeout: 15000 }))
    expect(await screen.findByText('church homepage', {}, { timeout: 8000 })).toBeInTheDocument()
    expect(screen.getByTestId('where')).toHaveTextContent(/^\/$/)
    expect(window.sessionStorage.getItem('meridian.fullName')).toBeNull()
    expect(window.sessionStorage.getItem('meridian.progress.mirrorPassed')).toBeNull()
  })

  it('shows five numbered cards in an ordered list', async () => {
    setProgress('trialWon')
    setProgress('mirrorPassed')
    const { container } = renderArchive('/antimeridian/daylight')
    await screen.findByRole('button', { name: 'To morning' }, { timeout: 15000 })
    const list = container.querySelector('ol')
    expect(list).not.toBeNull()
    const items = within(list as HTMLElement).getAllByRole('listitem')
    expect(items).toHaveLength(5)
    expect(WARNING_SIGNS).toHaveLength(5)
    items.forEach((item, i) => {
      expect(item).toHaveTextContent(String(i + 1))
      expect(item).toHaveTextContent(WARNING_SIGNS[i].title)
    })
  })

  it('has no BloodAsset and no sigil', async () => {
    setProgress('trialWon')
    setProgress('mirrorPassed')
    const { container } = renderArchive('/antimeridian/daylight')
    await screen.findByRole('button', { name: 'To morning' }, { timeout: 15000 })
    expect(container.querySelector('.am-blood')).toBeNull()
    expect(container.querySelector('.am-sigil')).toBeNull()
    expect(container.querySelector('.am-atmo')).toBeNull()
  })
})

describe('other archive pages', () => {
  it('still show the sound toggle', async () => {
    renderArchive('/antimeridian/writings')
    await screen.findByRole('heading', { level: 1 }, { timeout: 15000 })
    expect(screen.getByRole('button', { name: A11Y_LABELS.soundToggleAction })).toBeInTheDocument()
  })
})
