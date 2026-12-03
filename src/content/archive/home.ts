/**
 * Archive home page ("The Window") copy. Derived from the Reference
 * routes/index.tsx and Requirement 11. The visitor name is interpolated by the
 * page through `greeting`. Luke 8:17 lives in verses.ts.
 */

export interface FadingLine {
  readonly text: string
  /** Fade-in delay in seconds. */
  readonly delay: number
}

export const HOME = {
  metaTitle: 'Et tenebrae in luce lucent',
  metaDescription:
    'The door you came through is gone. A shattered six-panel window, and six shards hidden in the rooms of the archive.',
  /** Rendered above the title. */
  intro:
    "Shattered outward, from the inside, in 2003. The window on the church's public site is a replica.",
  /** Delay (seconds) of the block holding the title and the first two lines. */
  titleDelay: 0.2,
  /** Lines fading in with the title. `{firstName}` is replaced by the visitor's first name. */
  lines: ['The door you came through is gone.', 'You were expected, {firstName}.'],
  /** The closing line, fading in later. */
  seatLine: { text: 'We have kept your seat since 1906.', delay: 3 } satisfies FadingLine,
  /** Member count line shown under the intro lines. */
  memberLine: '114,204 souls bound. None released.',
  /** The one link from the home to the Archives page. */
  deskLink: "Begin at the archivist's desk →",
  /** Framed photo shown below the intro lines. */
  twins: {
    viewLabel: 'View full image:',
    closeLabel: 'Close image',
    items: [
      {
        image: '/images/congregation-dark.webp',
        width: 1600,
        height: 900,
        alt: 'The congregation seated in rows, every face turned toward the viewer.',
        caption: 'The congregation. They have kept your seat.',
      },
    ],
  },
  /** Label of the button shown while at least one shard is recovered. */
  resetLabel: 'Shatter it again',
  door: {
    heading: 'The Way Out',
    /** Link text once the window is whole. */
    linkLabel: 'The Way Out',
    /** Fade-in delay (seconds) of the link. */
    linkDelay: 3.2,
    /** Shown while the window is not whole. */
    sealed: 'Sealed until the window is whole.',
  },
} as const

/**
 * Replaces `{firstName}` in a home line with the visitor's first name. With no name,
 * the placeholder and its leading ", " are dropped ("You were expected.").
 */
export function fillName(line: string, firstName: string): string {
  const name = firstName.trim()
  if (name === '') return line.replace(', {firstName}', '').replace('{firstName}', '')
  return line.replace('{firstName}', name)
}
