import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { CAMERA_COPY } from '../../../content/archive/mirror'
import type { CameraStatus } from '../../../features/archive/camera/useHandTracker'
import { MirrorCamera } from './MirrorCamera'

let mockStatus: CameraStatus = 'idle'

vi.mock('../../../features/archive/camera/useHandTracker', () => ({
  useHandTracker: () => ({
    status: mockStatus,
    videoRef: createRef<HTMLVideoElement>(),
    begin: vi.fn(),
    stop: vi.fn(),
    onSample: vi.fn(),
  }),
}))

const props = { onSequence: vi.fn(), complete: false }

describe('MirrorCamera loader', () => {
  it('shows no loader before Begin', () => {
    mockStatus = 'idle'
    render(<MirrorCamera {...props} />)
    expect(screen.queryByRole('status', { name: CAMERA_COPY.loading })).toBeNull()
  })

  it('shows the pentagram loader while the tracker is loading', () => {
    mockStatus = 'loading'
    render(<MirrorCamera {...props} />)
    const loader = screen.getByRole('status', { name: CAMERA_COPY.loading })
    expect(loader).toHaveAttribute('data-done', 'false')
  })

  it('marks the loader done once running', () => {
    mockStatus = 'running'
    render(<MirrorCamera {...props} />)
    const loader = screen.getByRole('status', { name: CAMERA_COPY.loading })
    expect(loader).toHaveAttribute('data-done', 'true')
  })
})
