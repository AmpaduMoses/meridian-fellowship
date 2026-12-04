/**
 * Archive_Shell chrome copy: brand strings, navigation, footer lines and
 * accessible labels. Derived from the Reference PageShell and Requirement 4.
 * Paths are literal strings (as in lore.ts) so this module has no dependency
 * on the routes module.
 */
import { FILES } from './lore'

/** The archive home ("The Window"). Matches `archivePath('home')`. */
export const ARCHIVE_HOME = '/antimeridian' as const

/** Where the Escape control goes on Daylight and in judge mode (?demo=1): the Light_Side homepage. */
export const ESCAPE_HREF = '/' as const

/** Copy for the Escape control's "the door is gone" panel. */
export const ESCAPE_BLOCKED = {
  title: 'The door you came through is gone.',
  text: 'Find the six pieces.',
  /** Shown beside the shard count: "N of 6". */
  countLabel: 'Shards recovered',
  closeLabel: 'Close',
} as const

export const BRAND = {
  name: 'The Antimeridian',
  tagline: 'The Hidden Archive',
  /** Brand shown in the Morning_Scope (daylight ending). */
  morningName: 'The Meridian Fellowship',
  home: ARCHIVE_HOME,
} as const

export interface NavItem {
  readonly to: string
  readonly title: string
  /** False while the room is sealed. Omitted means open. */
  readonly isOpen?: boolean
}

/** File VIII (The Way Out) stays sealed until all six shards are found. */
const WAY_OUT_HREF = '/antimeridian/way-out'

const fileItem = (f: (typeof FILES)[number]): NavItem => ({
  to: f.to,
  title: f.title,
  isOpen: f.to !== WAY_OUT_HREF,
})

/** Main navigation: the eight files, I Membership to VIII The Way Out. */
export const NAV_ITEMS: readonly NavItem[] = FILES.map(fileItem)

/** Footer "All rooms" navigation: The Window and Archives (unnumbered), then the eight files. */
export const ALL_ROOMS: readonly NavItem[] = [
  { to: ARCHIVE_HOME, title: 'The Window' },
  { to: '/antimeridian/archives', title: 'Archives' },
  ...FILES.map(fileItem),
]

/** Resolves sealed items: File VIII is open only once all six shards are found. */
export function withOpenState(items: readonly NavItem[], allShardsFound: boolean): readonly NavItem[] {
  return items.map((i) => (i.to === WAY_OUT_HREF ? { ...i, isOpen: allShardsFound } : i))
}
export const FOOTER = {
  addressLines: ['Beneath Church Street', 'Ashford Cross, Massachusetts'],
  schedule: 'Fridays 00:00 (members) · every week since 06/06/06',
  disclaimer:
    'The Antimeridian and The Meridian Fellowship are fictional organisations created for creative purposes. No real church, person, or event is represented.',
  copyright: '© 2026 The Antimeridian. All members reserved.',
} as const

export const A11Y_LABELS = {
  mainNav: 'Main',
  allRoomsNav: 'All rooms',
  skipLink: 'Skip to main content',
  soundOn: 'Sound: on',
  soundOff: 'Sound: off',
  soundToggleAction: 'Toggle sound',
  escape: 'Escape the archive',
  escapeVisible: 'Escape',
  shardCounter: 'Shards recovered',
} as const

/** Archive-styled "Page not found" screen (Requirement 1.4). */
export const NOT_FOUND = {
  metaTitle: 'Page not found | The Antimeridian',
  metaDescription: 'This record is not in the archive.',
  eyebrow: 'Record 404',
  title: 'Page not found',
  intro: 'This record is not in the archive. It may have been removed.',
  homeLabel: 'Return to The Window',
} as const

/** One-time content note shown on the first archive page visited (Requirement 11). */
export const CONTENT_NOTE = {
  storageKey: 'meridian.archive.contentNote',
  title: 'Content note',
  text: 'Contains horror imagery: blood, occult symbols and a jumpscare.',
  continueLabel: 'Continue',
} as const
