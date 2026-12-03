import { useEffect, useRef, useState } from 'react'
import { CAMERA_COPY, LIGHTS } from '../../../content/archive/mirror'
import { useHandTracker, type CameraStatus } from '../../../features/archive/camera/useHandTracker'
import type { Touch } from '../../../features/archive/rules/mirrorRite'
import {
  cameraTouches,
  INITIAL_SIGN,
  stepSign,
  ZONES,
  type SignState,
} from '../../../features/archive/rules/signOfCross'
import { PentagramLoader } from '../PentagramLoader'
import './MirrorCamera.css'

export interface MirrorCameraProps {
  /** Called once with the four camera touches (already normalised by cameraTouches). */
  readonly onSequence: (touches: readonly Touch[]) => void
  /** True once four touches exist (from clicks or camera). The camera is stopped. */
  readonly complete: boolean
  /** Touches counted so far (raw, in the order made), so the lights can show them one by one. */
  readonly onProgress?: (touches: readonly Touch[]) => void
  /** Called when the camera is denied, missing, unsupported or fails to load. */
  readonly onUnavailable?: () => void
}

/** Time without a hand before the "raise your hand" hint appears. */
const NO_HAND_HINT_MS = 4000

function failureMessage(status: CameraStatus): string {
  switch (status) {
    case 'denied':
      return CAMERA_COPY.fallback.denied
    case 'not-found':
    case 'unsupported':
      return CAMERA_COPY.fallback.unsupported
    case 'load-failed':
      return CAMERA_COPY.fallback.loadFailed
    default:
      return ''
  }
}

/**
 * Optional webcam sign of the cross. Nothing is requested until "Begin" is
 * pressed. Frames stay on this device: no recording, storage or network.
 */
export function MirrorCamera({
  onSequence,
  complete,
  onProgress,
  onUnavailable,
}: MirrorCameraProps) {
  const { status, videoRef, begin, stop, onSample } = useHandTracker()
  const [noHand, setNoHand] = useState(false)
  const [loaderSettled, setLoaderSettled] = useState(false)
  const signRef = useRef<SignState>(INITIAL_SIGN)
  const lastHandRef = useRef(0)
  const noHandRef = useRef(false)
  const onSequenceRef = useRef(onSequence)
  const completeRef = useRef(complete)
  const onProgressRef = useRef(onProgress)
  const onUnavailableRef = useRef(onUnavailable)

  useEffect(() => {
    onSequenceRef.current = onSequence
    completeRef.current = complete
    onProgressRef.current = onProgress
    onUnavailableRef.current = onUnavailable
  }, [onSequence, complete, onProgress, onUnavailable])

  useEffect(() => {
    if (
      status === 'denied' ||
      status === 'not-found' ||
      status === 'unsupported' ||
      status === 'load-failed'
    ) {
      onUnavailableRef.current?.()
    }
  }, [status])

  useEffect(() => {
    onSample((sample, nowMs) => {
      if (completeRef.current) return
      if (sample) lastHandRef.current = nowMs
      else if (lastHandRef.current === 0) lastHandRef.current = nowMs
      const hint = !sample && nowMs - lastHandRef.current >= NO_HAND_HINT_MS
      if (hint !== noHandRef.current) {
        noHandRef.current = hint
        setNoHand(hint)
      }
      const prevCount = signRef.current.touches.length
      const next = stepSign(signRef.current, sample, nowMs)
      signRef.current = next
      if (next.touches.length >= 4) {
        completeRef.current = true
        onSequenceRef.current(cameraTouches(next.touches))
      } else if (next.touches.length !== prevCount) {
        onProgressRef.current?.(next.touches)
      }
    })
  }, [onSample])

  useEffect(() => {
    if (complete) stop()
  }, [complete, stop])

  const running = status === 'running'
  const busy = status === 'requesting' || status === 'loading'
  const active = running || busy
  const failure = failureMessage(status)

  const handleBegin = (): void => {
    signRef.current = INITIAL_SIGN
    lastHandRef.current = 0
    noHandRef.current = false
    setNoHand(false)
    setLoaderSettled(false)
    onProgressRef.current?.([])
    void begin()
  }

  let message = failure
  if (running && noHand) message = CAMERA_COPY.fallback.noHand
  else if (running && signMessage) message = signMessage

  return (
    <div className="am-camera">
      <div className="am-camera__stage" hidden={!active}>
        <video
          ref={videoRef}
          className="am-camera__video"
          muted
          playsInline
          aria-label={CAMERA_COPY.previewLabel}
        />
        <div className="am-camera__zones" aria-hidden="true">
          {LIGHTS.map((light) => {
            const z = FALLBACK_ZONES[light.touch]
            return (
              <span
                key={light.touch}
                className="am-camera__zone"
                style={{
                  left: `${(z.cx - z.rx) * 100}%`,
                  top: `${(z.cy - z.ry) * 100}%`,
                  width: `${z.rx * 200}%`,
                  height: `${z.ry * 200}%`,
                }}
              />
            )
          })}
        </div>
      </div>

      {(status === 'loading' || (running && !loaderSettled)) && (
        <PentagramLoader
          className="am-camera__loader"
          size={72}
          label={CAMERA_COPY.loading}
          done={running}
          onSettled={() => setLoaderSettled(true)}
        />
      )}

      {running && (
        <>
          <p className="am-camera__guide">{CAMERA_COPY.guide}</p>
          <p className="am-camera__status">{CAMERA_COPY.status}</p>
        </>
      )}

      {!active && !complete && (
        <button type="button" className="am-camera__button" onClick={handleBegin}>
          {CAMERA_COPY.begin}
        </button>
      )}
      {active && (
        <button type="button" className="am-camera__button" onClick={stop}>
          {CAMERA_COPY.stop}
        </button>
      )}

      <p className="am-camera__message" aria-live="polite">
        {message}
      </p>
    </div>
  )
}
