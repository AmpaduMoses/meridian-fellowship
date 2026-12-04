import { SoundProvider } from './audio/SoundContext'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { clearProgress, setProgress } from './progress'
import ArchiveRoutes from './ArchiveRoutes'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/antimeridian/*" element={<SoundProvider><ArchiveRoutes /></SoundProvider>} />
      </Routes>
    </MemoryRouter>,
  )
}

beforeEach(() => {
  window.sessionStorage.clear()
  window.sessionStorage.setItem('meridian.archive.contentNote', '1')
  // The Way Out and the trials need the whole window: all six shards.
  window.sessionStorage.setItem('meridian.shards', JSON.stringify(['the-wolf', 'the-last-supper', 'the-kiss', 'the-denial', 'the-trial', 'peters-cross']))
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
    // Lucia opens on a warning card; the question sheet follows after "Begin".
    fireEvent.click(await screen.findByRole('button', { name: 'Begin' }))
    await screen.findByRole('heading', { level: 2 })
    expect(container.querySelectorAll('.am-trial--lucia .am-atmo-layer img.am-blood').length).toBeGreaterThan(0)
    const layer = container.querySelector('.am-trial--lucia .am-atmo-layer')
    expect(layer?.getAttribute('aria-hidden')).toBe('true')
    expect(layer?.contains(container.querySelector('.am-trial__question'))).toBe(false)
  })

  it("puts lighter blood on the investigator's folder", async () => {
    const { container } = renderAt('/antimeridian/way-out/investigator')
    await screen.findByRole('heading', { level: 2 })
    const folder = container.querySelector('.am-trial--investigator')
    expect(folder).not.toBeNull()
    expect(folder?.querySelectorAll('img.am-blood--splatter-2, img.am-blood--splatter-1')).toHaveLength(1)
    expect(folder?.querySelectorAll('img.am-blood--smear')).toHaveLength(1)
    expect(folder?.querySelectorAll('img.am-blood')).toHaveLength(2)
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
