import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { safeSession } from '../../storage/safeStorage';
import { stopAllLoops } from './loopManager';

export interface SoundValue {
  enabled: boolean;
  toggle: () => void;
  /** True once the player has clicked or pressed a key at least once. */
  unlocked: boolean;
  /** enabled && unlocked. Nothing may start audio while this is false. */
  canPlay: boolean;
}

const SoundContext = createContext<SoundValue | null>(null);

/** Session key for the Mute_Toggle. Absent means not muted. */
const MUTE_KEY = 'meridian.muted';

export function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState<boolean>(() => safeSession.get(MUTE_KEY) !== 'muted');
  const [unlocked, setUnlocked] = useState<boolean>(false);
  const toggle = useCallback(() => setEnabled((current) => !current), []);

  // Persist on every change; muting also stops loops and cancels speech.
  useEffect(() => {
    if (enabled) {
      safeSession.remove(MUTE_KEY);
      return;
    }
    safeSession.set(MUTE_KEY, 'muted');
    stopAllLoops();
    try {
      window.speechSynthesis?.cancel();
    } catch {
      /* silent by design */
    }
  }, [enabled]);

  useEffect(() => {
    if (unlocked) return undefined;
    const unlock = () => setUnlocked(true);
    window.addEventListener('pointerdown', unlock, { capture: true, once: true });
    window.addEventListener('keydown', unlock, { capture: true, once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock, { capture: true });
      window.removeEventListener('keydown', unlock, { capture: true });
    };
  }, [unlocked]);

  const value = useMemo<SoundValue>(
    () => ({ enabled, toggle, unlocked, canPlay: enabled && unlocked }),
    [enabled, toggle, unlocked],
  );
  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

// The provider and its hook share one file by design (task 12.1).
// eslint-disable-next-line react-refresh/only-export-components
export function useSound(): SoundValue {
  const value = useContext(SoundContext);
  if (value === null) {
    throw new Error('useSound must be used inside a SoundProvider');
  }
  return value;
}
