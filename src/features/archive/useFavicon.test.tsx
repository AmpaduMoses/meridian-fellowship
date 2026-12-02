import { describe, it, expect, afterEach } from 'vitest'
import { render } from '@testing-library/react'
import { useFavicon, ANTIMERIDIAN_FAVICON } from './useFavicon'

function Probe() {
  useFavicon()
  return null
}

const icon = () => document.head.querySelector("link[rel~='icon']")

afterEach(() => {
  document.head.querySelectorAll("link[rel~='icon']").forEach((n) => n.remove())
})

describe('useFavicon', () => {
  it('swaps the icon on mount and restores it on unmount', () => {
    const link = document.createElement('link')
    link.rel = 'icon'
    link.setAttribute('href', '/favicon.svg')
    document.head.appendChild(link)

    const { unmount } = render(<Probe />)
    expect(icon()?.getAttribute('href')).toBe(ANTIMERIDIAN_FAVICON)
    unmount()
    expect(icon()?.getAttribute('href')).toBe('/favicon.svg')
  })

  it('creates the link when absent and removes it on unmount', () => {
    const { unmount } = render(<Probe />)
    expect(icon()?.getAttribute('href')).toBe(ANTIMERIDIAN_FAVICON)
    unmount()
    expect(icon()).toBeNull()
  })
})
