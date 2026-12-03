import { describe, expect, it } from 'vitest'
import { MIRROR_BEGIN_AGAIN } from '../../../content/archive/mirror'
import { poseZones, type PoseLandmarks } from './poseZones'
import { RITE_OF_DEPARTURE, riteOutcome, type Touch } from './mirrorRite'
import {
  cameraTouches,
  DWELL_MS,
  FALLBACK_ZONES,
  INITIAL_SIGN,
  SIGN_WINDOW_MS,
  stepSign,
  ZONES,
  type SignState,
} from './signOfCross'

/** Holds the fingertip in a zone long enough to count, starting at `t`. */
function touch(s: SignState, zone: Touch, t: number): SignState {
  const z = ZONES[zone]
  const p = { x: z.cx, y: z.cy }
  const entered = stepSign(s, p, t)
  return stepSign(entered, p, t + DWELL_MS)
}

describe('stepSign', () => {
  it('counts the true order and resets nothing', () => {
    let s = INITIAL_SIGN
    const order: Touch[] = ['forehead', 'chest', 'left', 'right']
    order.forEach((z, i) => {
      s = touch(s, z, i * 1000)
    })
    expect(s.touches).toEqual(order)
    expect(riteOutcome(cameraTouches(s.touches))).toBe('daylight')
  })

  it('accepts the Orthodox order and maps it to the true sign', () => {
    let s = INITIAL_SIGN
    const order: Touch[] = ['forehead', 'chest', 'right', 'left']
    order.forEach((z, i) => {
      s = touch(s, z, i * 1000)
    })
    expect(s.touches).toEqual(order)
    expect(riteOutcome(cameraTouches(s.touches))).toBe('daylight')
  })

  it('resets with the message on a wrong-order touch, and never reaches the Rite of Departure', () => {
    const s = touch(INITIAL_SIGN, 'chest', 0)
    expect(s.touches).toEqual([])
    expect(s.message).toBe(MIRROR_BEGIN_AGAIN)
    expect(MIRROR_BEGIN_AGAIN).toBe('Begin again, as it was given.')
  })

  it('clears a partial sequence SIGN_WINDOW_MS after the first touch', () => {
    let s = touch(INITIAL_SIGN, 'forehead', 0)
    expect(s.touches).toHaveLength(1)
    s = stepSign(s, null, DWELL_MS + SIGN_WINDOW_MS - 1)
    expect(s.touches).toHaveLength(1)
    s = stepSign(s, null, DWELL_MS + SIGN_WINDOW_MS)
    expect(s.touches).toEqual([])
  })

  it('does not reset after 10 seconds any more', () => {
    let s = touch(INITIAL_SIGN, 'forehead', 0)
    s = stepSign(s, null, 10500)
    expect(s.touches).toEqual(['forehead'])
  })

  it('rejects the Rite of Departure: its first touch is already wrong', () => {
    let s = touch(INITIAL_SIGN, 'chest', 0)
    expect(s.touches).toEqual([])
    s = touch(s, 'forehead', 1000)
    s = touch(s, 'right', 2000)
    s = touch(s, 'left', 3000)
    expect(s.touches).not.toEqual(RITE_OF_DEPARTURE)
    expect(s.touches.length).toBeLessThan(4)
  })

  it('does not count a touch before the 400ms dwell', () => {
    const z = ZONES.forehead
    const p = { x: z.cx, y: z.cy }
    let s = stepSign(INITIAL_SIGN, p, 0)
    s = stepSign(s, p, DWELL_MS - 1)
    expect(DWELL_MS).toBe(400)
    expect(s.touches).toEqual([])
    s = stepSign(s, p, DWELL_MS)
    expect(s.touches).toEqual(['forehead'])
  })

  it('has a 12 second window', () => {
    expect(SIGN_WINDOW_MS).toBe(12000)
  })

  it('resets with the message on a wrong order after a correct start', () => {
    let s = touch(INITIAL_SIGN, 'forehead', 0)
    s = touch(s, 'left', 1000)
    expect(s.touches).toEqual([])
    expect(s.message).toBe(MIRROR_BEGIN_AGAIN)
  })

  it('uses the zones argument', () => {
    const z = FALLBACK_ZONES.forehead
    const p = { x: z.cx + ZONES.forehead.rx * 1.3, y: z.cy }
    let s = stepSign(INITIAL_SIGN, p, 0)
    s = stepSign(s, p, DWELL_MS)
    expect(s.touches).toEqual([])
    s = stepSign(INITIAL_SIGN, p, 0, FALLBACK_ZONES)
    s = stepSign(s, p, DWELL_MS, FALLBACK_ZONES)
    expect(s.touches).toEqual(['forehead'])
  })
})

describe('poseZones', () => {
  it('puts the player\u2019s own left on the left of the mirrored screen', () => {
    const pose: { x: number; y: number }[] = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5 }))
    // Unmirrored camera frame: the player's left shoulder (11) is on the image right.
    pose[0] = { x: 0.5, y: 0.3 }
    pose[11] = { x: 0.7, y: 0.6 }
    pose[12] = { x: 0.3, y: 0.6 }
    const zones = poseZones(pose as PoseLandmarks)
    expect(zones.left.cx).toBeCloseTo(0.3)
    expect(zones.right.cx).toBeCloseTo(0.7)
    expect(zones.left.cx).toBeLessThan(zones.right.cx)
    expect(zones.forehead.cy).toBeLessThan(0.3)
    expect(zones.chest.cy).toBeGreaterThan(0.6)
  })

  it('places forehead above the nose and chest below the shoulder midpoint', () => {
    const pose = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5 }))
    pose[0] = { x: 0.5, y: 0.25 }
    pose[11] = { x: 0.65, y: 0.55 }
    pose[12] = { x: 0.35, y: 0.6 }
    const zones = poseZones(pose)
    expect(zones.forehead.cy).toBeLessThan(0.25)
    expect(zones.chest.cy).toBeGreaterThan((0.55 + 0.6) / 2)
    expect(zones.chest.cx).toBeCloseTo(0.5)
  })

  it('anchors the shoulder zones on landmarks 11 and 12 (mirrored x)', () => {
    const pose = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5 }))
    pose[0] = { x: 0.5, y: 0.3 }
    pose[11] = { x: 0.8, y: 0.62 }
    pose[12] = { x: 0.2, y: 0.58 }
    const zones = poseZones(pose)
    expect(zones.left).toMatchObject({ cx: expect.closeTo(0.2, 5), cy: 0.62 })
    expect(zones.right).toMatchObject({ cx: expect.closeTo(0.8, 5), cy: 0.58 })
  })

  it('throws when a needed landmark is missing', () => {
    expect(() => poseZones([{ x: 0, y: 0 }])).toThrow()
  })
})

