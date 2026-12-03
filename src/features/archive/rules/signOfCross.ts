/**
 * Pose rule for the Mirror Room webcam check. Pure: no React, DOM or MediaPipe.
 * The zone centres are copies of the LIGHTS positions in
 * src/content/archive/mirror.ts (a unit test keeps the two in step).
 */
import { MIRROR_BEGIN_AGAIN } from '../../../content/archive/mirror'
import { TRUE_SIGN, type Touch } from './mirrorRite'

/** One fingertip position per frame, mirrored and normalised to 0..1. */
export interface HandSample {
  readonly x: number
  readonly y: number
}

/** An ellipse in normalised view coordinates. */
export interface Zone {
  readonly cx: number
  readonly cy: number
  readonly rx: number
  readonly ry: number
}

export type ZoneSet = Readonly<Record<Touch, Zone>>

const RX = 0.12
const RY = 0.16

export const ZONES: ZoneSet = {
  forehead: { cx: 0.5, cy: 0.2, rx: RX, ry: RY },
  left: { cx: 0.27, cy: 0.4, rx: RX, ry: RY },
  right: { cx: 0.73, cy: 0.4, rx: RX, ry: RY },
  chest: { cx: 0.5, cy: 0.76, rx: RX, ry: RY },
}

/** Fixed zones with larger radii, used when no Pose model is available. */
export const FALLBACK_ZONES: ZoneSet = {
  forehead: { ...ZONES.forehead, rx: RX * 1.5, ry: RY * 1.5 },
  left: { ...ZONES.left, rx: RX * 1.5, ry: RY * 1.5 },
  right: { ...ZONES.right, rx: RX * 1.5, ry: RY * 1.5 },
  chest: { ...ZONES.chest, rx: RX * 1.5, ry: RY * 1.5 },
}

/** Time the fingertip must stay inside one zone to count a touch. */
export const DWELL_MS = 400
/** Total time allowed from the first touch to the fourth. */
export const SIGN_WINDOW_MS = 12000

/** Orders the camera accepts: the true sign, and the Orthodox order (right before left). */
const ORTHODOX_SIGN: readonly Touch[] = ['forehead', 'chest', 'right', 'left']
const ACCEPTED_ORDERS: readonly (readonly Touch[])[] = [TRUE_SIGN, ORTHODOX_SIGN]

const MAX_TOUCHES = 4
const ZONE_KEYS: readonly Touch[] = ['forehead', 'left', 'right', 'chest']

export interface SignState {
  /** Zone the fingertip is currently dwelling in, or null. */
  readonly zone: Touch | null
  /** Time the fingertip entered `zone`. */
  readonly enteredAt: number
  /** Last zone counted as a touch (used to ignore an immediate repeat). */
  readonly lastCounted: Touch | null
  /** Time of the first touch in the current sequence (0 when there are none). */
  readonly firstTouchAt: number
  readonly touches: readonly Touch[]
  /** Set when a wrong-order touch cleared the sequence; cleared by the next counted touch. */
  readonly message: string | null
}

export const INITIAL_SIGN: SignState = {
  zone: null,
  enteredAt: 0,
  lastCounted: null,
  firstTouchAt: 0,
  touches: [],
  message: null,
}

/** The zone whose ellipse contains the position, or null. */
export function zoneAt(p: HandSample, zones: ZoneSet = ZONES): Touch | null {
  for (const key of ZONE_KEYS) {
    const z = zones[key]
    const dx = (p.x - z.cx) / z.rx
    const dy = (p.y - z.cy) / z.ry
    if (dx * dx + dy * dy <= 1) return key
  }
  return null
}

/** True when `touches` followed by `next` is the start of an accepted order. */
function continuesAnOrder(touches: readonly Touch[], next: Touch): boolean {
  return ACCEPTED_ORDERS.some(
    (order) => touches.every((t, i) => order[i] === t) && order[touches.length] === next,
  )
}

/**
 * Advances the rule by one frame. `sample` is the index fingertip, or null when
 * no hand is visible. A touch counts after DWELL_MS inside one zone; the same
 * zone straight after itself is ignored; adding stops at four touches. The
 * sequence clears SIGN_WINDOW_MS after its first touch, and clears at once with
 * a message when a touch is not the next one in either accepted order.
 */
export function stepSign(
  state: SignState,
  sample: HandSample | null,
  nowMs: number,
  zones: ZoneSet = ZONES,
): SignState {
  let s = state
  if (
    s.touches.length > 0 &&
    s.touches.length < MAX_TOUCHES &&
    nowMs - s.firstTouchAt >= SIGN_WINDOW_MS
  ) {
    s = { ...s, touches: [], lastCounted: null, firstTouchAt: 0 }
  }
  if (s.touches.length >= MAX_TOUCHES) return s

  const zone = sample ? zoneAt(sample, zones) : null
  if (zone === null) {
    return s.zone === null ? s : { ...s, zone: null, enteredAt: 0 }
  }
  if (zone !== s.zone) {
    return { ...s, zone, enteredAt: nowMs }
  }
  if (nowMs - s.enteredAt >= DWELL_MS && zone !== s.lastCounted) {
    if (!continuesAnOrder(s.touches, zone)) {
      return { ...s, touches: [], lastCounted: zone, firstTouchAt: 0, message: MIRROR_BEGIN_AGAIN }
    }
    return {
      ...s,
      lastCounted: zone,
      firstTouchAt: s.touches.length === 0 ? nowMs : s.firstTouchAt,
      touches: [...s.touches, zone],
      message: null,
    }
  }
  return s
}

/**
 * Forehead, chest, right, left (the other tradition) is rewritten to
 * TRUE_SIGN. Every other sequence is returned unchanged.
 */
export function cameraTouches(touches: readonly Touch[]): readonly Touch[] {
  if (touches.length === ORTHODOX_SIGN.length && touches.every((t, i) => t === ORTHODOX_SIGN[i])) {
    return TRUE_SIGN
  }
  return touches
}
