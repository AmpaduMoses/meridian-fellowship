export const ARCHIVE_BASE = '/antimeridian' as const

export type ArchiveRouteKey =
  | 'home'
  | 'archives'
  | 'writings'
  | 'rituals'
  | 'correspondence'
  | 'shepherds'
  | 'lightbearers'
  | 'exposed'
  | 'mirror-room'
  | 'membership'
  | 'way-out'
  | 'examination'
  | 'the-bell'
  | 'the-watchers'
  | 'daylight'
  | 'kept'

/** Builds an absolute archive URL. 'home' maps to the base path itself. */
export function archivePath(key: ArchiveRouteKey, hash?: string): string {
  const path = key === 'home' ? ARCHIVE_BASE : `${ARCHIVE_BASE}/${key}`
  return hash ? `${path}#${hash}` : path
}
