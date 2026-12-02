/**
 * Shattered window rule: counts recovered shards and decides whether
 * The Way Out opens. Pure TypeScript, no React or DOM.
 */

export type PanelId =
  | 'the-wolf'
  | 'the-last-supper'
  | 'the-kiss'
  | 'the-denial'
  | 'the-trial'
  | 'peters-cross'

/** The six panels of the window, in display order. */
export const PANEL_IDS: readonly PanelId[] = [
  'the-wolf',
  'the-last-supper',
  'the-kiss',
  'the-denial',
  'the-trial',
  'peters-cross',
]

export interface WindowProgress {
  recovered: number
  total: number
  restored: boolean
  label: string
}

export function isPanelId(id: string): id is PanelId {
  return (PANEL_IDS as readonly string[]).includes(id)
}

/** The Way Out opens only when every panel has its shard back. Non-panel ids are ignored. */
export function windowProgress(found: ReadonlySet<string>): WindowProgress {
  const total = PANEL_IDS.length
  const recovered = PANEL_IDS.filter((id) => found.has(id)).length
  return {
    recovered,
    total,
    restored: recovered === total,
    label: `Shards recovered: ${recovered} of ${total}`,
  }
}
