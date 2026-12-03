/**
 * Webcam hand tracking for the Mirror Room (Requirement 37).
 *
 * `begin()` is the only place that calls getUserMedia. MediaPipe is loaded with
 * a dynamic import after permission is granted, and its wasm and model are
 * self-hosted (paths from src/content/archive/mirror.ts). Each frame becomes at
 * most one HandSample. No frame is copied, stored or sent anywhere.
 */
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import type { HandLandmarker, NormalizedLandmark, PoseLandmarker } from '@mediapipe/tasks-vision'
import {
  MEDIAPIPE_MODEL_PATH,
  MEDIAPIPE_POSE_MODEL_PATH,
  MEDIAPIPE_WASM_PATH,
} from '../../../content/archive/mirror'
import { poseZones } from '../rules/poseZones'
import { FALLBACK_ZONES, type HandSample, type ZoneSet } from '../rules/signOfCross'
import { withTimeout } from './withTimeout'

export type CameraStatus =
  | 'idle'
  | 'requesting'
  | 'loading'
  | 'running'
  | 'stopped'
  | 'denied'
  | 'not-found'
  | 'load-failed'
  | 'unsupported'

/** `zones` come from Pose when it is available, otherwise FALLBACK_ZONES. */
export type SampleCallback = (sample: HandSample | null, nowMs: number, zones: ZoneSet) => void

export interface HandTracker {
  status: CameraStatus
  videoRef: RefObject<HTMLVideoElement | null>
  /** The only place that calls getUserMedia. */
  begin: () => Promise<void>
  /** Idempotent. */
  stop: () => void
  /** Registers the (single) per-frame callback. */
  onSample: (cb: SampleCallback) => void
}

/** Limit for video start plus model loading, counted from the permission answer. */
const MODEL_LOAD_TIMEOUT_MS = 10_000

/** About 15 frames per second. */
const FRAME_INTERVAL_MS = 1000 / 15

/** Landmark 8 is the tip of the index finger. */
const INDEX_FINGERTIP = 8

/** Run Pose on every third hand frame; zones are reused in between. */
const POSE_EVERY = 3

/** Landmark 8 (index fingertip), with x mirrored to match the mirrored preview. */
export function handSampleFromLandmarks(
  landmarks: readonly NormalizedLandmark[],
): HandSample | null {
  const p = landmarks[INDEX_FINGERTIP]
  if (!p) return null
  return { x: 1 - p.x, y: p.y }
}

function errorName(err: unknown): string {
  return err instanceof Error || err instanceof DOMException ? err.name : ''
}

export function useHandTracker(): HandTracker {
  const [status, setStatus] = useState<CameraStatus>('idle')
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const landmarkerRef = useRef<HandLandmarker | null>(null)
  const poseRef = useRef<PoseLandmarker | null>(null)
  const callbackRef = useRef<SampleCallback | null>(null)
  const frameHandleRef = useRef<number | null>(null)
  const frameKindRef = useRef<'video' | 'raf' | null>(null)
  /** Bumped by every stop() so an in-flight begin() knows it was cancelled. */
  const sessionRef = useRef(0)
  const activeRef = useRef(false)

  const cancelFrame = useCallback((): void => {
    const handle = frameHandleRef.current
    if (handle !== null) {
      const video = videoRef.current
      if (frameKindRef.current === 'video' && video && 'cancelVideoFrameCallback' in video) {
        video.cancelVideoFrameCallback(handle)
      } else {
        cancelAnimationFrame(handle)
      }
    }
    frameHandleRef.current = null
    frameKindRef.current = null
  }, [])

  const release = useCallback((): void => {
    cancelFrame()
    const stream = streamRef.current
    streamRef.current = null
    if (stream) {
      for (const track of stream.getTracks()) track.stop()
    }
    const landmarker = landmarkerRef.current
    landmarkerRef.current = null
    if (landmarker) {
      try {
        landmarker.close()
      } catch {
        // Already closed.
      }
    }
    const pose = poseRef.current
    poseRef.current = null
    if (pose) {
      try {
        pose.close()
      } catch {
        // Already closed.
      }
    }
    const video = videoRef.current
    if (video) {
      video.pause()
      video.srcObject = null
    }
  }, [cancelFrame])

  const stop = useCallback((): void => {
    sessionRef.current += 1
    const wasActive = activeRef.current
    activeRef.current = false
    release()
    if (wasActive) setStatus('stopped')
  }, [release])

  const onSample = useCallback((cb: SampleCallback): void => {
    callbackRef.current = cb
  }, [])

  const begin = useCallback(async (): Promise<void> => {
    if (activeRef.current) return
    const mediaDevices: MediaDevices | undefined =
      typeof navigator === 'undefined' ? undefined : navigator.mediaDevices
    if (!mediaDevices || typeof mediaDevices.getUserMedia !== 'function') {
      setStatus('unsupported')
      return
    }

    sessionRef.current += 1
    const session = sessionRef.current
    activeRef.current = true
    const cancelled = (): boolean => sessionRef.current !== session

    const fail = (next: CameraStatus): void => {
      if (cancelled()) return
      activeRef.current = false
      sessionRef.current += 1
      release()
      setStatus(next)
    }

    setStatus('requesting')
    let stream: MediaStream
    try {
      stream = await mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: 640, height: 480 },
        audio: false,
      })
    } catch (err) {
      const name = errorName(err)
      if (name === 'NotAllowedError' || name === 'SecurityError') fail('denied')
      else if (name === 'NotFoundError' || name === 'OverconstrainedError') fail('not-found')
      else fail('load-failed')
      return
    }
    if (cancelled()) {
      for (const track of stream.getTracks()) track.stop()
      return
    }
    streamRef.current = stream
    setStatus('loading')

    // Everything from video play to the landmarkers runs inside one limit that
    // starts now, after the permission answer. If it expires, fail() bumps the
    // session, so a late-finishing load closes what it created.
    const load = async (): Promise<void> => {
      const video = videoRef.current
      if (!video) throw new Error('No video element')
      video.srcObject = stream
      await video.play()
      if (cancelled()) return

      const vision = await import('@mediapipe/tasks-vision')
      if (cancelled()) return
      const fileset = await vision.FilesetResolver.forVisionTasks(MEDIAPIPE_WASM_PATH)
      if (cancelled()) return

      const create = (delegate: 'GPU' | 'CPU'): Promise<HandLandmarker> =>
        vision.HandLandmarker.createFromOptions(fileset, {
          baseOptions: { modelAssetPath: MEDIAPIPE_MODEL_PATH, delegate },
          numHands: 1,
          runningMode: 'VIDEO',
        })
      let landmarker: HandLandmarker
      try {
        landmarker = await create('GPU')
      } catch {
        if (cancelled()) return
        landmarker = await create('CPU')
      }
      if (cancelled()) {
        landmarker.close()
        return
      }
      landmarkerRef.current = landmarker

      // Pose is optional: a missing or broken model means FALLBACK_ZONES.
      try {
        const createPose = (delegate: 'GPU' | 'CPU'): Promise<PoseLandmarker> =>
          vision.PoseLandmarker.createFromOptions(fileset, {
            baseOptions: { modelAssetPath: MEDIAPIPE_POSE_MODEL_PATH, delegate },
            numPoses: 1,
            runningMode: 'VIDEO',
          })
        let pose: PoseLandmarker
        try {
          pose = await createPose('GPU')
        } catch {
          if (cancelled()) return
          pose = await createPose('CPU')
        }
        if (cancelled()) {
          pose.close()
          return
        }
        poseRef.current = pose
      } catch {
        poseRef.current = null
      }
    }
    try {
      await withTimeout(load(), MODEL_LOAD_TIMEOUT_MS)
    } catch {
      fail('load-failed')
      return
    }
    if (cancelled()) return

    // Frame loop.
    let lastRun = 0
    let lastVideoTime = -1
    let lastStamp = 0
    let frames = 0
    let zones: ZoneSet = FALLBACK_ZONES
    const tick = (): void => {
      if (cancelled()) return
      const video = videoRef.current
      const landmarker = landmarkerRef.current
      if (!video || !landmarker) return
      const now = performance.now()
      if (now - lastRun >= FRAME_INTERVAL_MS && video.currentTime !== lastVideoTime) {
        lastRun = now
        lastVideoTime = video.currentTime
        const stamp = Math.max(now, lastStamp + 1)
        lastStamp = stamp
        try {
          const result = landmarker.detectForVideo(video, stamp)
          const first = result.landmarks[0]
          const pose = poseRef.current
          if (pose && frames % POSE_EVERY === 0) {
            try {
              const body = pose.detectForVideo(video, stamp).landmarks[0]
              if (body) zones = poseZones(body)
            } catch {
              poseRef.current = null
              zones = FALLBACK_ZONES
            }
          }
          frames += 1
          callbackRef.current?.(first ? handSampleFromLandmarks(first) : null, now, zones)
        } catch {
          fail('load-failed')
          return
        }
        if (cancelled()) return
      }
      schedule()
    }
    const schedule = (): void => {
      const video = videoRef.current
      if (video && 'requestVideoFrameCallback' in video) {
        frameKindRef.current = 'video'
        frameHandleRef.current = video.requestVideoFrameCallback(tick)
      } else {
        frameKindRef.current = 'raf'
        frameHandleRef.current = requestAnimationFrame(tick)
      }
    }
    setStatus('running')
    schedule()
  }, [release])

  useEffect(() => {
    const onHidden = (): void => {
      if (document.visibilityState === 'hidden') stop()
    }
    window.addEventListener('pagehide', stop)
    document.addEventListener('visibilitychange', onHidden)
    return () => {
      window.removeEventListener('pagehide', stop)
      document.removeEventListener('visibilitychange', onHidden)
      stop()
    }
  }, [stop])

  return { status, videoRef, begin, stop, onSample }
}
