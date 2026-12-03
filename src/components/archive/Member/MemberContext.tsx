import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import { normalizeName } from '../../../features/archive/rules/member';
import { firstNameOf } from '../../../features/registration/storage';

export interface MemberContextValue {
  fullName: string;
  /** First word of the full name, or '' when no name is known. */
  firstName: string;
  joinedAt: Date | null;
  issueCard: (name: string) => void;
}

export interface MemberProviderProps {
  children: ReactNode;
  seedName?: string;
  /** The stored join time, when the player has joined. */
  seedJoinedAt?: Date;
}

const MemberContext = createContext<MemberContextValue | null>(null);

/** In-memory only. Nothing is stored or transmitted. */
export function MemberProvider({ children, seedName, seedJoinedAt }: MemberProviderProps) {
  const [fullName, setFullName] = useState<string>(
    () => normalizeName(seedName),
  );
  const [joinedAt, setJoinedAt] = useState<Date | null>(seedJoinedAt ?? null);

  useEffect(() => {
    // Deliberate post-mount timestamp: joinedAt is null until the page has mounted.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setJoinedAt((current) => current ?? new Date());
  }, []);

  const issueCard = useCallback((name: string) => {
    const normalized = normalizeName(name);
    if (normalized === '') return;
    setFullName(normalized);
    setJoinedAt(new Date());
  }, []);

  const value = useMemo<MemberContextValue>(
    () => ({ fullName, firstName: firstNameOf(fullName), joinedAt, issueCard }),
    [fullName, joinedAt, issueCard],
  );

  return <MemberContext.Provider value={value}>{children}</MemberContext.Provider>;
}

// The provider and its hook share one file by design (task 11.1).
// eslint-disable-next-line react-refresh/only-export-components
export function useMember(): MemberContextValue {
  const context = useContext(MemberContext);
  if (context === null) {
    throw new Error('useMember must be used inside MemberProvider');
  }
  return context;
}
