import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor, fireEvent } from '@testing-library/react'
import { CAMERA_COPY } from '../../../content/archive/mirror'
import { MirrorCamera } from './MirrorCamera'

// The real tracker hook runs; only the browser camera and the model loader are stubbed.
vi.mock('@mediapipe/tasks-vision', () => ({
  FilesetResolver: { forVisionTasks: () => new Promise(() => {}) },
  HandLandmarker: {},
  PoseLandmarker: {},
}))

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('MirrorCamera camera tracks', () => {
  it('stops every camera track when it unmounts', async () => {
    const stopTrack = vi.fn()
    const stream = { getTracks: () => [{ stop: stopTrack }, { stop: stopTrack }] }
    const getUserMedia = vi.fn().mockResolvedValue(stream)
    vi.stubGlobal('navigator', { ...navigator, mediaDevices: { getUserMedia } })
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined)
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})

    const { unmount } = render(<MirrorCamera onSequence={vi.fn()} complete={false} />)
    fireEvent.click(screen.getByRole('button', { name: CAMERA_COPY.begin }))
    await waitFor(() => expect(getUserMedia).toHaveBeenCalledTimes(1))
    await waitFor(() => expect(screen.getByRole('status')).toBeInTheDocument())
    expect(stopTrack).not.toHaveBeenCalled()

    unmount()
    expect(stopTrack).toHaveBeenCalledTimes(2)
  })
})
