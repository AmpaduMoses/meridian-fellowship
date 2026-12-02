/** Deterministic pseudo-random generator (mulberry32). Never use Math.random for atmosphere geometry. */
export function seededRandom(seed: number): () => number {
  let a = (seed | 0) >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Dried crimson palette. Bright red is never used. */
export const DRIED = ['#5A0A0A', '#6B0F0F', '#7A1414', '#8B1A1A'] as const

export function pick<T>(items: ReadonlyArray<T>, rnd: () => number): T {
  return items[Math.floor(rnd() * items.length) % items.length]
}

export function cx(...parts: Array<string | undefined | false>): string {
  return parts.filter(Boolean).join(' ')
}

export interface AtmosphereProps {
  className?: string
  /** 0 to 1. Defaults differ per component. */
  opacity?: number
}
