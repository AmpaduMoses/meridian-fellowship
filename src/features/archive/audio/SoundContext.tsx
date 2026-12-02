import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

export interface SoundValue {
  enabled: boolean;
  toggle: () => void;
}

const SoundContext = createContext<SoundValue | null>(null);

export function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState<boolean>(true);
  const toggle = useCallback(() => setEnabled((current) => !current), []);
  const value = useMemo<SoundValue>(() => ({ enabled, toggle }), [enabled, toggle]);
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
