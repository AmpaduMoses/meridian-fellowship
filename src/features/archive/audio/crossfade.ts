export const CROSSFADE_MS = 2000
export const LIGHT_CHOIR_VOLUME = 0.25
export const ANTI_CHOIR_VOLUME = 0.3

export interface ChoirVolumes {
  light: number
  anti: number
}

/**
 * Pure: the two choir volumes `elapsedMs` into a crossfade. The light choir
 * falls linearly from `lightFrom` to 0 and the anti choir rises linearly from
 * 0 to `antiTo`. Elapsed time is clamped to 0..durationMs.
 */
export function crossfadeVolumes(
  elapsedMs: number,
  durationMs: number = CROSSFADE_MS,
  lightFrom: number = LIGHT_CHOIR_VOLUME,
  antiTo: number = ANTI_CHOIR_VOLUME,
): ChoirVolumes {
  const t =
    durationMs <= 0 || Number.isNaN(elapsedMs)
      ? 1
      : Math.min(1, Math.max(0, elapsedMs / durationMs))
  return { light: lightFrom * (1 - t), anti: antiTo * t }
}
