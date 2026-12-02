/**
 * Pose rule for the Mirror Room webcam check. Pure: no React, DOM or MediaPipe.
 * The zone centres are copies of the LIGHTS positions in
 * src/content/archive/mirror.ts (a unit test keeps the two in step).
 */
import { TRUE_SIGN, type Touch } from './mirrorRite'

/** One hand position per frame, mirrored and normalised to 0..1. */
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

const RX = 0.12
const RY = 0.16

export const ZONES: Readonly<Record<Touch, Zone>> = {
  forehead: { cx: 0.5, cy: 0.2, rx: RX, ry: RY },
  left: { cx: 0.27, cy: 0.4, rx: RX, ry: RY },
  right: { cx: 0.73, cy: 0.4, rx: RX, ry: RY },
  chest: { cx: 0.5, cy: 0.76, rx: RX, ry: RY },
}

/** Time the hand must stay inside one zone to count a touch. */
export const DWELL_MS = 400
/** With no new touch for this long, the partial sequence clears. */
export const IDLE_RESET_MS = 10000

const MAX_TOUCHES = 4
const ZONE_KEYS: readonly Touch[] = ['forehead', 'left', 'right', 'chest']

export interface SignState {
  /** Zone the hand is currently dwelling in, or null. */
  readonly zone: Touch | null
  /** Time the hand entered `zone`. */
  readonly enteredAt: number
  /** Last zone counted as a touch (used to ignore an immediate repeat). */
  readonly lastCounted: Touch | null
  readonly lastCountAt: number
  readonly touches: readonly Touch[]
}

export const INITIAL_SIGN: SignState = {
  zone: null,
  enteredAt: 0,
  lastCounted: null,
  lastCountAt: 0,
  touches: [],
}

/** The zone whose ellipse contains the position, or null. */
export function zoneAt(p: HandSample): Touch | null {
  for (const key of ZONE_KEYS) {
    const z = ZONES[key]
    const dx = (p.x - z.cx) / z.rx
    const dy = (p.y - z.cy) / z.ry
    if (dx * dx + dy * dy <= 1) return key
  }
  return null
}

/**
 * Advances the rule by one frame. `sample` is null when no hand is visible.
 * A touch counts after DWELL_MS inside one zone; the same zone straight after
 * itself is ignored; adding stops at four touches; the partial sequence clears
 * after IDLE_RESET_MS without a new touch.
 */
export function stepSign(state: SignState, sample: HandSample | null, nowMs: number): SignState {
  let s = state
  if (
    s.touches.length > 0 &&
    s.touches.length < MAX_TOUCHES &&
    nowMs - s.lastCountAt >= IDLE_RESET_MS
  ) {
    s = { ...s, touches: [], lastCounted: null, lastCountAt: nowMs }
  }
  if (s.touches.length >= MAX_TOUCHES) return s

  const zone = sample ? zoneAt(sample) : null
  if (zone === null) {
    return s.zone === null ? s : { ...s, zone: null, enteredAt: 0 }
  }
  if (zone !== s.zone) {
    return { ...s, zone, enteredAt: nowMs }
  }
  if (nowMs - s.enteredAt >= DWELL_MS && zone !== s.lastCounted) {
    return {
      ...s,
      lastCounted: zone,
      lastCountAt: nowMs,
      touches: [...s.touches, zone],
    }
  }
  return s
}

/**
 * Forehead, chest, right, left (the other tradition) is rewritten to
 * TRUE_SIGN. Every other sequence is returned unchanged.
 */
export function cameraTouches(touches: readonly Touch[]): readonly Touch[] {
  const other: readonly Touch[] = ['forehead', 'chest', 'right', 'left']
  if (touches.length === other.length && touches.every((t, i) => t === other[i])) {
    return TRUE_SIGN
  }
  return touches
}
