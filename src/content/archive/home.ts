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
  metaTitle: 'Tenebrae in Luce',
  metaDescription:
    'The door you came through is gone. A shattered six-panel window, and six shards hidden in the rooms of the archive.',
  /** Rendered above the title. */
  intro:
    "Shattered outward, from the inside, in 2003. The window on the church's public site is a replica.",
  title: 'TENEBRAE IN LUCE',
  /** Delay (seconds) of the block holding the title and the first two lines. */
  titleDelay: 0.2,
  /** Lines fading in with the title. `{fullName}` is replaced by the visitor's name. */
  lines: ['The door you came through is gone.', 'You were expected, {fullName}.'],
  /** The closing line, fading in later. */
  seatLine: { text: 'We have kept your seat since 1906.', delay: 3 } satisfies FadingLine,
  /** Framed dark twins shown below the doorways. */
  twins: {
    viewLabel: 'View full image:',
    closeLabel: 'Close image',
    items: [
      {
        image: '/images/window-dark.webp',
        width: 2400,
        height: 654,
        alt: 'The six-panel window as it stands in the archive: the glass dark, the figures turned away.',
        caption: 'The window, as it is kept here.',
      },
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
 * Replaces `{fullName}` in a home line with the visitor's name. With no name,
 * the placeholder and its leading ", " are dropped ("You were expected.").
 */
export function fillName(line: string, fullName: string): string {
  const name = fullName.trim()
  if (name === '') return line.replace(', {fullName}', '').replace('{fullName}', '')
  return line.replace('{fullName}', name)
}
