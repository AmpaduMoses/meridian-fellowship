import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { ShardFound } from './ShardFound'
import { isPanelId } from '../../../features/archive/rules/shatteredWindow'
import type { PanelId } from '../../../features/archive/rules/shatteredWindow'

export interface ShardsValue {
  found: ReadonlySet<PanelId>
  /** Idempotent: recovering an already-found shard changes nothing. */
  recover: (id: PanelId) => void
  reset: () => void
}

const ShardsContext = createContext<ShardsValue | null>(null)

/** sessionStorage key for the recovered shards. Stays in this tab; never sent anywhere. */
export const SHARDS_STORAGE_KEY = 'meridian.shards'

function readStoredShards(): ReadonlySet<PanelId> {
  try {
    const raw = window.sessionStorage.getItem(SHARDS_STORAGE_KEY)
    if (raw === null) return new Set()
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return new Set()
    return new Set(parsed.filter((id): id is PanelId => typeof id === 'string' && isPanelId(id)))
  } catch {
    return new Set()
  }
}

/**
 * Which shards have been recovered. Kept in sessionStorage so they survive a trip
 * back to the church (the bound ending): shards stay found.
 */
export function ShardsProvider({ children }: { children: ReactNode }) {
  const [found, setFound] = useState<ReadonlySet<PanelId>>(readStoredShards)

  useEffect(() => {
    try {
      if (found.size === 0) window.sessionStorage.removeItem(SHARDS_STORAGE_KEY)
      else window.sessionStorage.setItem(SHARDS_STORAGE_KEY, JSON.stringify([...found]))
    } catch {
      /* storage unavailable: shards live in memory only */
    }
  }, [found])

  const value = useMemo<ShardsValue>(
    () => ({
      found,
      recover: (id) =>
        setFound((prev) => (prev.has(id) ? prev : new Set(prev).add(id))),
      reset: () => setFound((prev) => (prev.size === 0 ? prev : new Set())),
    }),
    [found],
  )
  return (
    <ShardsContext.Provider value={value}>
      {children}
      <ShardFound />
    </ShardsContext.Provider>
  )
}

// The provider and its hook share one file by design (task 10.1).
// eslint-disable-next-line react-refresh/only-export-components
export function useShards(): ShardsValue {
  const context = useContext(ShardsContext)
  if (!context) throw new Error('useShards must be used inside ShardsProvider')
  return context
}
