import { useEffect, useRef, type CSSProperties, type ReactElement } from 'react'
import {
  JUMPSCARE_IMAGE,
  JUMPSCARE_STING,
  JUMPSCARE_TIMING,
  JUMPSCARE_VIBRATION,
  JUMPSCARE_ZOOM,
} from '../../content/archive/jumpscare'
import { playClip } from '../archive/audio/playClip'
import { useSound } from '../archive/audio/SoundContext'
import './JumpscareOverlay.css'

export interface JumpscareOverlayProps {
  reduceMotion: boolean
  /** Called once, after the image has been shown for imageMs. */
  onDone: () => void
}

/**
 * The final image. Zooms to 1.08 and shakes once, then calls onDone. Under
 * reduced motion it is a still image with no fullscreen and no vibration.
 * Every browser call is guarded so a refusal never breaks the page.
 */
export function JumpscareOverlay({ reduceMotion, onDone }: JumpscareOverlayProps): ReactElement {
  const { canPlay } = useSound()
  const doneRef = useRef(onDone)
  useEffect(() => {
    doneRef.current = onDone
  }, [onDone])
  const canPlayRef = useRef(canPlay)
  useEffect(() => {
    canPlayRef.current = canPlay
  }, [canPlay])

  useEffect(() => {
    let fullscreenRequested = false
    if (!reduceMotion) {
      try {
        const result = document.documentElement.requestFullscreen?.() as Promise<void> | undefined
        fullscreenRequested = true
        result?.catch?.(() => undefined)
      } catch {
        /* refused: carry on */
      }
      try {
        navigator.vibrate?.([...JUMPSCARE_VIBRATION])
      } catch {
        /* unsupported: carry on */
      }
    }
    if (canPlayRef.current) playClip(JUMPSCARE_STING, 0.8)

    const leaveFullscreen = (): void => {
      if (!fullscreenRequested) return
      try {
        if (document.fullscreenElement) {
          const result = document.exitFullscreen?.() as Promise<void> | undefined
          result?.catch?.(() => undefined)
        }
      } catch {
        /* silent */
      }
    }

    const timer = window.setTimeout(() => {
      leaveFullscreen()
      doneRef.current()
    }, JUMPSCARE_TIMING.imageMs)
    return () => {
      window.clearTimeout(timer)
      leaveFullscreen()
    }
  }, [reduceMotion])

  const style = {
    '--jumpscare-ms': `${JUMPSCARE_TIMING.imageMs}ms`,
    '--jumpscare-zoom': JUMPSCARE_ZOOM,
  } as CSSProperties

  return (
    <div className="jumpscare" data-testid="jumpscare-overlay" aria-hidden="true" style={style}>
      <img
        className="jumpscare__image"
        data-still={reduceMotion}
        src={JUMPSCARE_IMAGE}
        alt=""
        draggable={false}
      />
    </div>
  )
}

export default JumpscareOverlay
