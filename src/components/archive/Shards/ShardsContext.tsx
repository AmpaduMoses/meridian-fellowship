import { createContext, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { PanelId } from '../../../features/archive/rules/shatteredWindow'

export interface ShardsValue {
  found: ReadonlySet<PanelId>
  /** Idempotent: recovering an already-found shard changes nothing. */
  recover: (id: PanelId) => void
  reset: () => void
}

const ShardsContext = createContext<ShardsValue | null>(null)

/** Which shards have been recovered. In-memory only: a reload forgets them. */
export function ShardsProvider({ children }: { children: ReactNode }) {
  const [found, setFound] = useState<ReadonlySet<PanelId>>(() => new Set())

  const value = useMemo<ShardsValue>(
    () => ({
      found,
      recover: (id) =>
        setFound((prev) => (prev.has(id) ? prev : new Set(prev).add(id))),
      reset: () => setFound((prev) => (prev.size === 0 ? prev : new Set())),
    }),
    [found],
  )

  return <ShardsContext.Provider value={value}>{children}</ShardsContext.Provider>
}

// The provider and its hook share one file by design (task 10.1).
// eslint-disable-next-line react-refresh/only-export-components
export function useShards(): ShardsValue {
  const context = useContext(ShardsContext)
  if (!context) throw new Error('useShards must be used inside ShardsProvider')
  return context
}
