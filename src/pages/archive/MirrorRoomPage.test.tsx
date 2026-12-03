import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import type { ReactNode } from 'react'
import { LIGHTS, MIRROR_COPY } from '../../content/archive/mirror'
import MirrorRoomPage from './MirrorRoomPage'

// The shell needs the shard and sound providers; the page itself does not.
vi.mock('../../components/archive/PageShell/PageShell', () => ({
  PageShell: ({ children }: { children: ReactNode }) => <div>{children}</div>,
}))
vi.mock('../../components/archive/MirrorCamera/MirrorCamera', () => ({
  MirrorCamera: ({ onUnavailable }: { onUnavailable?: () => void }) => (
    <button type="button" onClick={onUnavailable}>
      camera-stub
    </button>
  ),
}))

function setup() {
  render(
    <MemoryRouter>
      <MirrorRoomPage />
    </MemoryRouter>,
  )
}

const light = (label: string) => screen.getByRole('button', { name: new RegExp(`^${label}`) })
const toClick = () => fireEvent.click(screen.getByRole('button', { name: MIRROR_COPY.noCameraLink }))

describe('MirrorRoomPage', () => {
  it('starts in camera mode with the lights locked', () => {
    setup()
    expect(screen.getByText('camera-stub')).toBeInTheDocument()
    for (const l of LIGHTS) expect(light(l.label)).toBeDisabled()
  })

  it('switches camera to click and back', () => {
    setup()
    toClick()
    expect(screen.queryByText('camera-stub')).toBeNull()
    for (const l of LIGHTS) expect(light(l.label)).toBeEnabled()
    fireEvent.click(screen.getByRole('button', { name: MIRROR_COPY.useCamera }))
    expect(screen.getByText('camera-stub')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: MIRROR_COPY.noCameraLink })).toBeInTheDocument()
    for (const l of LIGHTS) expect(light(l.label)).toBeDisabled()
  })

  it('switches to click mode when the camera is unavailable', () => {
    setup()
    fireEvent.click(screen.getByText('camera-stub'))
    expect(screen.getByRole('button', { name: MIRROR_COPY.useCamera })).toBeInTheDocument()
  })

  it('undoes the last lit light when it is clicked again', () => {
    setup()
    toClick()
    fireEvent.click(light('Forehead'))
    fireEvent.click(light('Chest'))
    expect(light('Chest')).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(light('Chest'))
    expect(light('Chest')).toHaveAttribute('aria-pressed', 'false')
    expect(light('Forehead')).toHaveAttribute('aria-pressed', 'true')
  })

  it('does not change anything when an earlier lit light is clicked', () => {
    setup()
    toClick()
    fireEvent.click(light('Forehead'))
    fireEvent.click(light('Chest'))
    fireEvent.click(light('Forehead'))
    expect(light('Forehead')).toHaveAttribute('aria-pressed', 'true')
    expect(light('Chest')).toHaveAttribute('aria-pressed', 'true')
  })

  it('"Start again" clears all four lights', () => {
    setup()
    toClick()
    // Three touches stay short of an ending, so the page stays put before reset.
    fireEvent.click(light('Forehead'))
    fireEvent.click(light('Chest'))
    fireEvent.click(light('Left'))
    fireEvent.click(screen.getByRole('button', { name: MIRROR_COPY.reset }))
    for (const l of LIGHTS) expect(light(l.label)).toHaveAttribute('aria-pressed', 'false')
  })

  it('operates every control with the keyboard (native buttons, none removed from tab order)', () => {
    setup()
    toClick()
    const controls = [
      ...LIGHTS.map((l) => light(l.label)),
      screen.getByRole('button', { name: MIRROR_COPY.useCamera }),
      screen.getByRole('button', { name: MIRROR_COPY.reset }),
    ]
    for (const c of controls) {
      expect(c.tagName).toBe('BUTTON')
      expect(c).toHaveAttribute('type', 'button')
      expect(c).not.toHaveAttribute('tabindex', '-1')
    }
    light('Forehead').focus()
    expect(document.activeElement).toBe(light('Forehead'))
  })
})
