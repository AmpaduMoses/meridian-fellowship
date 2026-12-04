import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { CAMERA_COPY, LIGHTS } from '../../../content/archive/mirror'
import { useHandTracker, type CameraStatus } from '../../../features/archive/camera/useHandTracker'
import type { Touch } from '../../../features/archive/rules/mirrorRite'
import {
  cameraTouches,
  FALLBACK_ZONES,
  INITIAL_SIGN,
  stepSign,
  type SignState,
  type ZoneSet,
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
  /** Start the camera as soon as the component mounts (used by "Use my camera after all"). */
  readonly autoBegin?: boolean
  /** Where to show the live camera (inside the mirror glass). Falls back to inline. */
  readonly stageHost?: HTMLElement | null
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
  autoBegin = false,
  stageHost = null,
}: MirrorCameraProps) {
  const { status, videoRef, begin, stop, onSample } = useHandTracker()
  const [noHand, setNoHand] = useState(false)
  const [loaderSettled, setLoaderSettled] = useState(false)
  const [signMessage, setSignMessage] = useState<string | null>(null)
  const signMessageRef = useRef<string | null>(null)
  const dotRef = useRef<HTMLSpanElement | null>(null)
  const zoneRefs = useRef<Partial<Record<Touch, HTMLSpanElement | null>>>({})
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
    const placeZones = (zones: ZoneSet): void => {
      for (const light of LIGHTS) {
        const el = zoneRefs.current[light.touch]
        if (!el) continue
        const z = zones[light.touch]
        el.style.left = `${(z.cx - z.rx) * 100}%`
        el.style.top = `${(z.cy - z.ry) * 100}%`
        el.style.width = `${z.rx * 200}%`
        el.style.height = `${z.ry * 200}%`
      }
    }
    onSample((sample, nowMs, zones) => {
      placeZones(zones)
      const dot = dotRef.current
      if (dot) {
        if (sample) {
          dot.style.left = `${sample.x * 100}%`
          dot.style.top = `${sample.y * 100}%`
          dot.style.opacity = '1'
        } else {
          dot.style.opacity = '0'
        }
      }
      if (completeRef.current) return
      if (sample) lastHandRef.current = nowMs
      else if (lastHandRef.current === 0) lastHandRef.current = nowMs
      const hint = !sample && nowMs - lastHandRef.current >= NO_HAND_HINT_MS
      if (hint !== noHandRef.current) {
        noHandRef.current = hint
        setNoHand(hint)
      }
      const prevCount = signRef.current.touches.length
      const next = stepSign(signRef.current, sample, nowMs, zones)
      signRef.current = next
      if (next.message !== signMessageRef.current) {
        signMessageRef.current = next.message
        setSignMessage(next.message)
      }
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
    signMessageRef.current = null
    setSignMessage(null)
    setNoHand(false)
    setLoaderSettled(false)
    onProgressRef.current?.([])
    void begin()
  }

  const handleBeginRef = useRef(handleBegin)
  useEffect(() => {
    handleBeginRef.current = handleBegin
  })
  useEffect(() => {
    if (autoBegin) handleBeginRef.current()
  }, [autoBegin])

  let message = failure
  if (running && noHand) message = CAMERA_COPY.fallback.noHand
  else if (running && signMessage) message = signMessage

  const stage = (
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
              ref={(el) => {
                zoneRefs.current[light.touch] = el
              }}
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
        <span ref={dotRef} className="am-camera__dot" />
      </div>
      <div className="am-camera__vignette" aria-hidden="true" />
    </div>
  )

  return (
    <div className="am-camera">
      {stageHost ? createPortal(stage, stageHost) : stage}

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
        <>
          <button type="button" className="am-camera__button" onClick={handleBegin}>
            {CAMERA_COPY.begin}
          </button>
          <p className="am-camera__tips">{CAMERA_COPY.tips}</p>
        </>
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
