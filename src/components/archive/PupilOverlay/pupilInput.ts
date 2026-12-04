/**
 * Shared input source for every PupilOverlay on the page. One window
 * `pointermove` listener (and one `deviceorientation` listener, when no
 * permission prompt is needed) is attached while at least one overlay is
 * mounted. Nothing here leaves the device.
 */

export interface PupilInputState {
  pointer: { x: number; y: number } | null
  pointerAt: number
  tilt: { x: number; y: number } | null
  tiltAt: number
}

export const pupilInput: PupilInputState = {
  pointer: null,
  pointerAt: 0,
  tilt: null,
  tiltAt: 0,
}

let refCount = 0

function onPointerMove(e: PointerEvent): void {
  pupilInput.pointer = { x: e.clientX, y: e.clientY }
  pupilInput.pointerAt = performance.now()
}

function onOrientation(e: DeviceOrientationEvent): void {
  if (e.gamma === null || e.beta === null) return
  // ±30° of tilt maps to the full 3px (as a -1..1 ratio).
  const clamp = (v: number) => Math.min(1, Math.max(-1, v))
  pupilInput.tilt = { x: clamp(e.gamma / 30), y: clamp((e.beta - 45) / 30) }
  pupilInput.tiltAt = performance.now()
}

/** True only when tilt events arrive without a permission prompt (Requirement 8.6, 8.7). */
export function tiltNeedsNoPrompt(): boolean {
  if (typeof window === 'undefined' || typeof DeviceOrientationEvent === 'undefined') return false
  const ctor = DeviceOrientationEvent as unknown as { requestPermission?: unknown }
  return typeof ctor.requestPermission !== 'function'
}

export function acquirePupilInput(): void {
  refCount += 1
  if (refCount !== 1) return
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  if (tiltNeedsNoPrompt()) {
    window.addEventListener('deviceorientation', onOrientation, { passive: true })
  }
}

export function releasePupilInput(): void {
  refCount = Math.max(0, refCount - 1)
  if (refCount !== 0) return
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('deviceorientation', onOrientation)
  pupilInput.pointer = null
  pupilInput.tilt = null
}

/** Test helper: the current number of mounted overlays. */
export function pupilInputRefCount(): number {
  return refCount
}
