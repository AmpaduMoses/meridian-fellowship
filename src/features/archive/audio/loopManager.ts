import {
  ANTI_CHOIR_VOLUME,
  CROSSFADE_MS,
  LIGHT_CHOIR_VOLUME,
  crossfadeVolumes,
} from './crossfade'

export const LIGHT_CHOIR_SRC = '/audio/light-choir.mp3'
/** Dark side: "Haunted Title Screen Ambient" by TommasoMotteran (CC BY 4.0). */
export const ANTI_CHOIR_SRC = '/audio/anti-ambient.mp3'

export interface LoopHandle {
  stop(): void
  setVolume(volume: number): void
}

interface Entry {
  audio: HTMLAudioElement
  handle: LoopHandle
}

/** One live loop per source, so every caller shares one element. */
const loops = new Map<string, Entry>()
let fadeFrame: number | null = null

const clamp01 = (v: number): number => Math.min(1, Math.max(0, v))

/**
 * Starts (or reuses) a looping <audio>. Fails silently like playClip: a
 * missing file, blocked autoplay or unsupported environment returns null or
 * a harmless handle and never throws. Callers must only call this while
 * `useSound().canPlay` is true.
 */
export function startLoop(src: string, volume: number): LoopHandle | null {
  try {
    if (typeof Audio === 'undefined') return null
    const existing = loops.get(src)
    if (existing) {
      existing.audio.volume = clamp01(volume)
      return existing.handle
    }
    const audio = new Audio(src)
    audio.loop = true
    audio.volume = clamp01(volume)
    audio.addEventListener('error', () => undefined)
    const handle: LoopHandle = {
      stop() {
        try {
          audio.pause()
        } catch {
          /* silent by design */
        }
        if (loops.get(src)?.audio === audio) loops.delete(src)
      },
      setVolume(v: number) {
        try {
          audio.volume = clamp01(v)
        } catch {
          /* silent by design */
        }
      },
    }
    loops.set(src, { audio, handle })
    const result = audio.play() as Promise<void> | undefined
    if (result && typeof result.catch === 'function') {
      result.catch(() => undefined)
    }
    return handle
  } catch {
    return null
  }
}

function cancelFade(): void {
  if (fadeFrame !== null && typeof cancelAnimationFrame === 'function') {
    cancelAnimationFrame(fadeFrame)
  }
  fadeFrame = null
}

/**
 * Fades the light choir out and the anti choir in over `durationMs`
 * (default 2000ms), then stops the light choir. Fails silently. Callers
 * must only call this while `useSound().canPlay` is true.
 */
export function crossfadeChoirs(durationMs: number = CROSSFADE_MS): void {
  try {
    cancelFade()
    const light = loops.get(LIGHT_CHOIR_SRC)?.handle ?? null
    const anti = startLoop(ANTI_CHOIR_SRC, 0)
    if (typeof requestAnimationFrame !== 'function' || durationMs <= 0) {
      light?.stop()
      anti?.setVolume(ANTI_CHOIR_VOLUME)
      return
    }
    const startedAt = performance.now()
    const step = (now: number): void => {
      const v = crossfadeVolumes(
        now - startedAt,
        durationMs,
        LIGHT_CHOIR_VOLUME,
        ANTI_CHOIR_VOLUME,
      )
      light?.setVolume(v.light)
      anti?.setVolume(v.anti)
      if (now - startedAt >= durationMs) {
        fadeFrame = null
        light?.stop()
        return
      }
      fadeFrame = requestAnimationFrame(step)
    }
    fadeFrame = requestAnimationFrame(step)
  } catch {
    /* silent by design */
  }
}

/** Stops every loop. Used when sound is muted or the page unmounts. */
export function stopAllLoops(): void {
  cancelFade()
  for (const { handle } of [...loops.values()]) handle.stop()
}
