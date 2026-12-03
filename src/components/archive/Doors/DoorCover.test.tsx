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

  it('never names Lucia on the cover', () => {
    const lucia = TRIAL_DOORS[0]!
    const { container } = render(<DoorCover door={lucia} />)
    expect(container.textContent?.toLowerCase()).not.toContain('lucia')
  })
})
