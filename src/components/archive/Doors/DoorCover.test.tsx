import { fireEvent, render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TRIAL_DOORS } from '../../../content/archive/trials'
import { DoorCover } from './DoorCover'

describe('DoorCover', () => {
  it.each(TRIAL_DOORS)('shows the photo for $id, then the SVG fallback on error', (door) => {
    const { container, getByText } = render(<DoorCover door={door} />)
    const img = container.querySelector('img')
    expect(img?.getAttribute('src')).toBe(`/images/doors/door-${door.id}.webp`)
    expect(container.querySelector('svg')).toBeNull()

    fireEvent.error(img as HTMLImageElement)

    expect(container.querySelector('img')).toBeNull()
    expect(container.querySelector(`svg[data-cover="${door.id}"]`)).not.toBeNull()
    expect(getByText(door.coverText)).toBeTruthy()
  })

  it.each([
    ['lucia', 'The secret way. Trust me.'],
    ['martha', "Martha's notebook."],
    ['investigator', "The investigator's file."],
  ] as const)('renders the exact fallback copy for %s after an image error', (id, copy) => {
    const door = TRIAL_DOORS.find((d) => d.id === id)!
    const { container } = render(<DoorCover door={door} />)
    fireEvent.error(container.querySelector('img') as HTMLImageElement)
    expect(container.querySelector('[data-fallback="true"]')).not.toBeNull()
    expect(container.querySelector('.am-door-cover__text')?.textContent).toBe(copy)
  })

  it('never names Lucia on the cover', () => {
    const lucia = TRIAL_DOORS[0]!
    const { container } = render(<DoorCover door={lucia} />)
    expect(container.textContent?.toLowerCase()).not.toContain('lucia')
  })
})
