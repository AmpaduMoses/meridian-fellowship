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

describe('atmosphere exclusions', () => {
  it('puts no blood or occult marks on the Mirror Room page', async () => {
    setProgress('trialWon')
    const { container } = renderAt('/antimeridian/mirror-room')
    await screen.findByRole('heading', { level: 1 }, { timeout: 15000 })
    expect(container.querySelectorAll('[class*="am-atmo"]')).toHaveLength(0)
  })

  it("puts no blood or occult marks on Martha's trial page", async () => {
    const { container } = renderAt('/antimeridian/way-out/martha')
    await screen.findByRole('heading', { level: 2 })
    expect(container.querySelectorAll('[class*="am-atmo"]')).toHaveLength(0)
  })

  it("puts blood on Lucia's sheet, hidden from assistive tech and outside the text", async () => {
    const { container } = renderAt('/antimeridian/way-out/lucia')
    await screen.findByRole('heading', { level: 2 })
    expect(container.querySelectorAll('.am-trial--lucia .am-atmo').length).toBeGreaterThan(0)
    const layer = container.querySelector('.am-trial--lucia .am-atmo-layer')
    expect(layer?.getAttribute('aria-hidden')).toBe('true')
    expect(layer?.contains(container.querySelector('.am-trial__question'))).toBe(false)
  })

  it("puts lighter blood on the investigator's folder", async () => {
    const { container } = renderAt('/antimeridian/way-out/investigator')
    await screen.findByRole('heading', { level: 2 })
    const lucia = renderAt('/antimeridian/way-out/lucia')
    await screen.findAllByRole('heading', { level: 2 })
    expect(container.querySelectorAll('.am-trial--investigator .am-atmo').length).toBeGreaterThan(0)
    const drips = (root: HTMLElement, owner: string) =>
      root.querySelectorAll(`.am-trial--${owner} .am-atmo-drips-top rect`).length
    expect(drips(container, 'investigator')).toBeLessThan(drips(lucia.container, 'lucia'))
  })

  it("puts no blood or occult marks on Martha's notebook", async () => {
    const { container } = renderAt('/antimeridian/correspondence')
    await screen.findByRole('heading', { level: 1 }, { timeout: 15000 })
    const notebook = container.querySelector('.am-corr__cover')
    expect(notebook).not.toBeNull()
    expect(notebook?.querySelectorAll('[class*="am-atmo"]')).toHaveLength(0)
  })

  it('puts marks on the Archives page, to confirm the check can fail', async () => {
    const { container } = renderAt('/antimeridian/archives')
    await screen.findByRole('heading', { level: 1 }, { timeout: 15000 })
    expect(container.querySelectorAll('.am-atmo').length).toBeGreaterThan(0)
  })
})
