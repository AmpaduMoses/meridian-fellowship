import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { clearProgress, setProgress } from './progress'
import ArchiveRoutes from './ArchiveRoutes'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/antimeridian/*" element={<ArchiveRoutes />} />
      </Routes>
    </MemoryRouter>,
  )
}

beforeEach(() => {
  window.sessionStorage.clear()
  window.sessionStorage.setItem('meridian.archive.contentNote', '1')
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

describe('atmosphere exclusions', () => {
  it('puts no blood or occult marks on the Mirror Room page', async () => {
    setProgress('trialWon')
    const { container } = renderAt('/antimeridian/mirror-room')
    await screen.findByRole('heading', { level: 1 }, { timeout: 4000 })
    expect(container.querySelectorAll('[class*="am-atmo"]')).toHaveLength(0)
  })

  it("puts no blood or occult marks on Martha's trial page", async () => {
    const { container } = renderAt('/antimeridian/way-out/martha')
    await screen.findByRole('heading', { level: 2 })
    expect(container.querySelectorAll('[class*="am-atmo"]')).toHaveLength(0)
  })

  it("puts no blood or occult marks on Martha's notebook", async () => {
    const { container } = renderAt('/antimeridian/correspondence')
    await screen.findByRole('heading', { level: 1 }, { timeout: 4000 })
    const notebook = container.querySelector('.am-corr__cover')
    expect(notebook).not.toBeNull()
    expect(notebook?.querySelectorAll('[class*="am-atmo"]')).toHaveLength(0)
  })

  it('puts marks on the Archives page, to confirm the check can fail', async () => {
    const { container } = renderAt('/antimeridian/archives')
    await screen.findByRole('heading', { level: 1 }, { timeout: 4000 })
    expect(container.querySelectorAll('.am-atmo').length).toBeGreaterThan(0)
  })
})
