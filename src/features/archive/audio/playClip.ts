export const FLIP_STING_SRC = '/audio/flip-sting.mp3'

/**
 * Plays a short audio file. Fails silently: a missing file, a blocked
 * autoplay or an unsupported environment produces no error and no message.
 * Callers must only call this while `useSound().canPlay` is true.
 */
export function playClip(src: string, volume = 0.6): void {
  try {
    if (typeof Audio === 'undefined') return
    const audio = new Audio(src)
    audio.volume = Math.min(1, Math.max(0, volume))
    audio.addEventListener('error', () => undefined)
    const result = audio.play() as Promise<void> | undefined
    if (result && typeof result.catch === 'function') {
      result.catch(() => undefined)
    }
  } catch {
    /* silent by design */
  }
}
