type AudioContextConstructor = new () => AudioContext;

interface WindowWithWebkitAudio extends Window {
  AudioContext?: AudioContextConstructor;
  webkitAudioContext?: AudioContextConstructor;
}

const STRIKE_GAP_SECONDS = 0.55;
const PARTIALS_HZ: readonly number[] = [740, 1110];

/**
 * Plays `echoes` bell strikes. Call only from a click handler and only when
 * sound is enabled. The AudioContext is created here, never at import time.
 * Does nothing when Web Audio is unsupported.
 */
export function ringBell(echoes: number): void {
  if (typeof window === 'undefined') return;
  const Ctor: AudioContextConstructor | undefined =
    (window as WindowWithWebkitAudio).AudioContext ??
    (window as WindowWithWebkitAudio).webkitAudioContext;
  if (!Ctor) return;

  const count = Math.max(0, Math.floor(echoes));
  const context = new Ctor();
  for (let index = 0; index < count; index += 1) {
    const start = context.currentTime + index * STRIKE_GAP_SECONDS;
    for (const frequency of PARTIALS_HZ) {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(frequency, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.16, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.46);
    }
  }
  window.setTimeout(() => {
    void context.close();
  }, count * 550 + 600);
}
