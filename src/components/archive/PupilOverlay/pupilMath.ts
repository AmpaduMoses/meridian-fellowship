/** Rest positions and sizing for the Elias_Portrait pupils (Requirement 8.1, 8.2). */
export const PUPIL_REST = {
  left: { x: 0.508, y: 0.1174 },
  right: { x: 0.581, y: 0.1295 },
} as const

/** Pupil radius as a fraction of the portrait width (Requirement 8.1). */
export const PUPIL_RADIUS_RATIO = 0.0022
/** Soft edge blur in CSS pixels (Requirement 8.1). */
export const PUPIL_EDGE_BLUR_PX = 0.5
/** Maximum travel from rest in CSS pixels (Requirement 8.4). */
export const PUPIL_MAX_OFFSET_PX = 3
/** Lerp factor per frame (Requirement 8.4). */
export const PUPIL_LERP = 0.08

/**
 * One easing step toward `target` on a single axis. The target is first
 * clamped to ±`max`, so the result never leaves that range.
 */
export function clampedLerpStep(
  current: number,
  target: number,
  factor: number = PUPIL_LERP,
  max: number = PUPIL_MAX_OFFSET_PX,
): number {
  const limit = Math.abs(max)
  const clampedTarget = Math.min(limit, Math.max(-limit, target))
  const clampedCurrent = Math.min(limit, Math.max(-limit, current))
  return clampedCurrent + (clampedTarget - clampedCurrent) * factor
}
