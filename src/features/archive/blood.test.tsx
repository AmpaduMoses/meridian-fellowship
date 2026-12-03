import { SoundProvider } from './audio/SoundContext'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { Motto } from '../../components/archive/Motto'
import { DARK_PORTRAITS } from '../../content/archive/lightbearers'
import { clearProgress } from './progress'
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

describe('blood assets', () => {
  it('Motto uses the drips image and has no streaks', () => {
    const { container } = render(<Motto />)
    const imgs = Array.from(container.querySelectorAll('img.am-blood'))
    expect(imgs.some((i) => i.getAttribute('src')?.includes('blood-drips-top.webp'))).toBe(true)
    expect(container.querySelector('.am-motto__streaks')).toBeNull()
    for (const img of imgs) expect(img.getAttribute('aria-hidden')).toBe('true')
  })

  it('ledger and register carry blood images, all aria-hidden', async () => {
    const { container } = renderAt('/antimeridian/archives')
    await screen.findByRole('heading', { level: 1 }, { timeout: 15000 })
    expect(container.querySelectorAll('.archives__ledger img.am-blood').length).toBeGreaterThan(0)
    expect(container.querySelectorAll('.archives__register img.am-blood').length).toBeGreaterThan(0)
    for (const img of container.querySelectorAll('img.am-blood')) {
      expect(img.getAttribute('aria-hidden')).toBe('true')
    }
  })

  it('initiation record carries a blood image, aria-hidden', async () => {
    const { container } = renderAt('/antimeridian/writings')
    await screen.findByRole('heading', { level: 1 }, { timeout: 15000 })
    const imgs = container.querySelectorAll('.am-writings__form img.am-blood')
    expect(imgs.length).toBeGreaterThan(0)
    for (const img of imgs) expect(img.getAttribute('aria-hidden')).toBe('true')
  })

  it('Lightbearers Elias image URL has a cache-busting version', () => {
    expect(DARK_PORTRAITS.elias.image).toContain('?v=')
  })
})
