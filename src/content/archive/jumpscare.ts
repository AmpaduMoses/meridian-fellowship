/**
 * Copy, paths and timings for the final Jumpscare_Sequence (Requirement 6).
 * Order: fade to white, hold white, image on black, black, Homepage.
 */

export interface JumpscareContent {
  readonly finalLine: string
  readonly finalLineDelayMs: number
}

export const JUMPSCARE_TIMING = {
  whiteFadeMs: 1200,
  /** The screen stays white this long before the image (a held breath). */
  whiteHoldMs: 2600,
  imageMs: 500,
  blackMs: 300,
  finalLineDelayMs: 4000,
} as const

export const JUMPSCARE_IMAGE = '/images/jumpscare-elias.webp'
export const JUMPSCARE_VIBRATION: readonly number[] = [90, 40, 160]
export const JUMPSCARE_ZOOM = 1.08

export const jumpscareContent: JumpscareContent = {
  finalLine: "Friday Midnight Vigil, 00:00. We've saved you a seat.",
  finalLineDelayMs: JUMPSCARE_TIMING.finalLineDelayMs,
}
