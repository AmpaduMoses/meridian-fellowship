type AudioContextConstructor = new () => AudioContext;

interface WindowWithWebkitAudio extends Window {
  AudioContext?: AudioContextConstructor;
  webkitAudioContext?: AudioContextConstructor;
}

/**
 * Plays one short, low thud. Call only when sound is enabled. The AudioContext
 * is created here, never at import time. Does nothing when unsupported.
 */
export function playThud(): void {
  if (typeof window === 'undefined') return;
  const Ctor: AudioContextConstructor | undefined =
    (window as WindowWithWebkitAudio).AudioContext ??
    (window as WindowWithWebkitAudio).webkitAudioContext;
  if (!Ctor) return;

  const context = new Ctor();
  const start = context.currentTime;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(110, start);
  oscillator.frequency.exponentialRampToValueAtTime(42, start + 0.18);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(0.3, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + 0.24);
  window.setTimeout(() => {
    void context.close();
  }, 400);
}
