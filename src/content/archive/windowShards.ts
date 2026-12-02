import type { PanelId } from '../../features/archive/rules/shatteredWindow'

/** Intrinsic size of window-dark-shattered.webp and window-light.webp. */
export const WINDOW_IMAGE = { width: 2400, height: 654 } as const

export const WINDOW_IMAGES = {
  shattered: '/images/window-dark-shattered.webp',
  light: '/images/window-light.webp',
} as const

/** Position of a shard as a percentage of the window image. */
export interface ShardPlacement {
  readonly left: number
  readonly top: number
  readonly width: number
  readonly height: number
}

/** Copied from public/images/shards/shard-positions.json (checked by a test). */
export const WINDOW_SHARDS: Readonly<Record<PanelId, ShardPlacement>> = {
  'the-wolf': { left: 5.752, top: 45.873, width: 6.073, height: 30.071 },
  'the-last-supper': { left: 22.14, top: 22.936, width: 6.234, height: 34.552 },
  'the-kiss': { left: 38.384, top: 22.877, width: 6.411, height: 31.604 },
  'the-denial': { left: 54.177, top: 42.394, width: 6.411, height: 25.118 },
  'the-trial': { left: 72.188, top: 31.309, width: 5.704, height: 25.943 },
  'peters-cross': { left: 88.03, top: 45.696, width: 6.186, height: 22.877 },
}

export function shardImage(id: PanelId): string {
  return `/images/shards/shard-${id}.webp`
}
