export const MERIDIAN_TITLE = 'The Meridian Fellowship'
export const ANTIMERIDIAN_TITLE = 'The Antimeridian'

/** The tab title for a path: the archive is the Antimeridian, everything else the Meridian. */
export function titleForPath(pathname: string): string {
  return pathname.startsWith('/antimeridian') ? ANTIMERIDIAN_TITLE : MERIDIAN_TITLE
}

