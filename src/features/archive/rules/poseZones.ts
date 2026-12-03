/**
 * Body-anchored touch zones from MediaPipe Pose landmarks. Pure.
 * x is mirrored (1 - x) to match the mirrored preview, so "left" is the
 * player's own left and sits on the left of the screen.
 */
import type { Touch } from './mirrorRite'
import type { Zone } from './signOfCross'

/** The Pose landmarks used here; indices follow MediaPipe Pose (0 nose, 11 left shoulder, 12 right shoulder). */
export type PoseLandmarks = readonly { readonly x: number; readonly y: number }[]

const NOSE = 0
const LEFT_SHOULDER = 11
const RIGHT_SHOULDER = 12

const MIN_RADIUS = 0.06

/** Zones for forehead, chest, left shoulder and right shoulder. Needs landmarks 0, 11 and 12. */
export function poseZones(pose: PoseLandmarks): Record<Touch, Zone> {
  const nose = pose[NOSE]
  const ls = pose[LEFT_SHOULDER]
  const rs = pose[RIGHT_SHOULDER]
  if (!nose || !ls || !rs) throw new Error('poseZones needs landmarks 0, 11 and 12')

  const leftX = 1 - ls.x
  const rightX = 1 - rs.x
  const midX = (leftX + rightX) / 2
  const midY = (ls.y + rs.y) / 2
  const noseX = 1 - nose.x
  const width = Math.abs(leftX - rightX)
  const head = Math.max(midY - nose.y, 0.1)

  const r = Math.max(width * 0.3, MIN_RADIUS)
  return {
    forehead: { cx: noseX, cy: nose.y - head * 0.5, rx: r, ry: r },
    left: { cx: leftX, cy: ls.y, rx: r, ry: r },
    right: { cx: rightX, cy: rs.y, rx: r, ry: r },
    chest: { cx: midX, cy: midY + head * 0.6, rx: r, ry: r },
  }
}
