import { SoundProvider } from '../../features/archive/audio/SoundContext'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import ArchiveRoutes from '../../features/archive/ArchiveRoutes'
import { clearProgress } from '../../features/archive/progress'

function renderHome() {
  return render(
    <MemoryRouter initialEntries={['/antimeridian']}>
      <Routes>
        <Route path="/antimeridian/*" element={<SoundProvider><ArchiveRoutes /></SoundProvider>} />
      </Routes>
    </MemoryRouter>,
  )
}

beforeEach(() => {
  window.sessionStorage.clear()
  window.sessionStorage.setItem('meridian.archive.contentNote', '1')
  window.sessionStorage.setItem('meridian.fullName', 'Ada Lovelace')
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

describe('archive home', () => {
  it('shows the motto slot, member line and one link to the Archives page', async () => {
    const { container } = renderHome()
    await screen.findByText('114,204 souls bound. None released.', {}, { timeout: 15000 })
    expect(container.querySelector('.am-home__motto')).not.toBeNull()
    const h1s = screen.getAllByRole('heading', { level: 1 })
    expect(h1s).toHaveLength(1)
    expect(h1s[0]).toHaveTextContent('ET TENEBRAE IN LUCE LUCENT, ET LUX EAS NON COMPREHENDIT.')
    expect(h1s[0]).toHaveAttribute('lang', 'la')
    const focusable = container.querySelector('.am-motto__text') as HTMLElement
    expect(focusable.tabIndex).toBe(0)
    const english = '\u201CAnd the darkness shineth in the light; and the light comprehended it not.\u201D'
    expect(screen.getByText(english).id).toBe(focusable.getAttribute('aria-describedby'))
    expect(screen.queryByText('TENEBRAE IN LUCE')).toBeNull()
    const link = screen.getByRole('link', { name: "Begin at the archivist's desk →" })
    expect(link.getAttribute('href')).toBe('/antimeridian/archives')
  })

  it('has no File I-IX doorway cards', async () => {
    const { container } = renderHome()
    await screen.findByText('114,204 souls bound. None released.', {}, { timeout: 15000 })
    expect(container.querySelector('.am-home__rooms')).toBeNull()
    expect(screen.queryByText(/^File I\b/)).toBeNull()
  })
})
