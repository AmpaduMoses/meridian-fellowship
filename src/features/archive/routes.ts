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
  | 'daylight'
  | 'kept'
  | 'trial-lucia'
  | 'trial-martha'
  | 'trial-investigator'

/** Keys whose path segment differs from the key itself. */
const SEGMENTS: Partial<Record<ArchiveRouteKey, string>> = {
  'trial-lucia': 'way-out/lucia',
  'trial-martha': 'way-out/martha',
  'trial-investigator': 'way-out/investigator',
}

/** Builds an absolute archive URL. 'home' maps to the base path itself. */
export function archivePath(key: ArchiveRouteKey, hash?: string): string {
  const path = key === 'home' ? ARCHIVE_BASE : `${ARCHIVE_BASE}/${SEGMENTS[key] ?? key}`
  return hash ? `${path}#${hash}` : path
}
