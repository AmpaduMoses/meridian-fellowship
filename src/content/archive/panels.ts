import { archivePath, type ArchiveRouteKey } from '../../features/archive/routes'
import { PANEL_IDS as RULE_PANEL_IDS, type PanelId } from '../../features/archive/rules/shatteredWindow'

export type { PanelId }

/** Matches the --am-glass-* tokens in the archive stylesheet. */
export type GlassToken = 'ruby' | 'amber' | 'emerald' | 'sapphire' | 'violet' | 'rose'

export interface Panel {
  id: PanelId
  name: string
  /** Display name of the room that hides this panel's shard. */
  room: string
  /** Route key of that room. */
  routeKey: ArchiveRouteKey
  /** Absolute URL of that room. */
  route: string
  glass: GlassToken
  /** CSS colour value for this panel's glass. */
  color: string
}

function panel(
  id: PanelId,
  name: string,
  room: string,
  routeKey: ArchiveRouteKey,
  glass: GlassToken,
): Panel {
  return { id, name, room, routeKey, route: archivePath(routeKey), glass, color: `var(--am-glass-${glass})` }
}

/** The six lancet panels of the window, left to right. */
export const PANELS: readonly Panel[] = [
  panel('the-wolf', 'The Wolf', 'The Lightbearers', 'lightbearers', 'ruby'),
  panel('the-last-supper', 'The Last Supper', 'Correspondence', 'correspondence', 'amber'),
  panel('the-kiss', 'The Kiss', 'Correspondence', 'correspondence', 'emerald'),
  panel('the-denial', 'The Denial', 'The Lightbearers', 'lightbearers', 'sapphire'),
  panel('the-trial', 'The Trial', 'The Exposed', 'exposed', 'violet'),
  panel('peters-cross', "Peter's Cross", 'The Shepherds', 'shepherds', 'rose'),
]

export const PANEL_IDS: readonly PanelId[] = PANELS.map((p) => p.id)

// Keep content order identical to the rule's order.
if (PANEL_IDS.join() !== RULE_PANEL_IDS.join()) {
  throw new Error('PANELS order differs from shatteredWindow PANEL_IDS')
}
