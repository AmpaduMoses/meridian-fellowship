import { useCallback, useState } from 'react'
import { riteOutcome, type RiteOutcome, type Touch } from './rules/mirrorRite'

export interface MirrorTouches {
  readonly touches: readonly Touch[]
  readonly outcome: RiteOutcome
  /** Appends a touch. Ignored once four are made or when the place was already touched. */
  readonly addTouch: (touch: Touch) => void
  /** Replaces the sequence with a finished one from the camera (at most four touches). */
  readonly setSequence: (touches: readonly Touch[]) => void
  readonly reset: () => void
  /** Removes the last touch, only when `touch` is the most recent one. */
  readonly undoLast: (touch: Touch) => void
}

/**
 * The Mirror Room touch sequence. The four clickable lights and the optional
 * webcam check (MirrorCamera) both append to this one state.
 */
export function useMirrorTouches(): MirrorTouches {
  const [touches, setTouches] = useState<readonly Touch[]>([])

  const addTouch = useCallback((touch: Touch) => {
    setTouches((prev) => (prev.length >= 4 || prev.includes(touch) ? prev : [...prev, touch]))
  }, [])
  const setSequence = useCallback((next: readonly Touch[]) => {
    setTouches(next.slice(0, 4))
  }, [])
  const reset = useCallback(() => setTouches([]), [])

  const undoLast = useCallback((touch: Touch) => {
    setTouches((prev) => (prev.length > 0 && prev[prev.length - 1] === touch ? prev.slice(0, -1) : prev))
  }, [])

  return { touches, outcome: riteOutcome(touches), addTouch, setSequence, reset, undoLast }
}
