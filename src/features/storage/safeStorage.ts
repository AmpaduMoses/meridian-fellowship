/**
 * The single place that touches window.sessionStorage / window.localStorage.
 * Every call is wrapped in try/catch. When the real store is unavailable or a
 * write fails, values are kept in an in-memory map for the life of the page.
 * Nothing is ever sent anywhere.
 */
export type StorageKind = 'session' | 'local'

export interface SafeStorage {
  get(key: string, fallback?: string): string | undefined
  set(key: string, value: string): void
  remove(key: string): void
}

function realStore(kind: StorageKind): Storage {
  return kind === 'session' ? window.sessionStorage : window.localStorage
}

export function createSafeStorage(kind: StorageKind): SafeStorage {
  // Holds only values the real store could not keep, so a store cleared from
  // outside never resurrects stale data.
  const memory = new Map<string, string>()

  return {
    get(key, fallback) {
      try {
        const raw = realStore(kind).getItem(key)
        if (typeof raw === 'string') return raw
      } catch {
        /* fall through to memory */
      }
      return memory.get(key) ?? fallback
    },
    set(key, value) {
      try {
        realStore(kind).setItem(key, value)
        memory.delete(key)
      } catch {
        memory.set(key, value)
      }
    },
    remove(key) {
      memory.delete(key)
      try {
        realStore(kind).removeItem(key)
      } catch {
        /* storage unavailable: memory already cleared */
      }
    },
  }
}

export const safeSession: SafeStorage = createSafeStorage('session')
export const safeLocal: SafeStorage = createSafeStorage('local')
