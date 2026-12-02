/**
 * Copy for the Archives page, File I (Requirement 12). Strings are taken
 * from the reference archives.tsx. The page renders the markup; this file
 * holds only text, links and the ledger rows.
 */

export interface ExhibitLink {
  readonly text: string;
  readonly to: string;
}

export interface ObjectExhibit {
  readonly label: string;
  readonly title: string;
  /** Plain paragraphs, in order. */
  readonly paragraphs: readonly string[];
  /** Paragraph styled in the blood accent, rendered after the paragraphs. */
  readonly accentParagraph?: string;
  readonly link?: ExhibitLink;
}

export type LedgerLine = readonly [date: string, entry: string];

export const archivesContent = {
  eyebrow: 'File I \u00B7 Beneath the church \u00B7 Members only',
  title: 'Archives',
  intro:
    'Everything the Fellowship never showed you is kept on this desk, under seal. Break one.',
  metaDescription:
    "File I. The archivist's desk: sealed files, a brass key, an engraving, the church grounds and a drawer that is never locked.",
  deskHeading: 'Also on the desk',
  folder: {
    tabPrefix: 'File',
    caption: 'The Antimeridian \u00B7 Sealed',
    action: 'Break the seal \u2192',
  },
  objects: [
    {
      label: 'Object 1 \u00B7 Brass',
      title: 'The key',
      paragraphs: [
        'Warm to the touch. It fits no door upstairs.',
        'The teeth are worn on one side only, as if it has only ever been turned to lock.',
      ],
    },
    {
      label: 'Object 2 \u00B7 Print, 1906',
      title: 'The engraving',
      paragraphs: [
        'A sun going down over water. Turn it the other way up and it is the Fellowship\u2019s letterhead.',
      ],
      accentParagraph: 'It was always this way up.',
    },
    {
      label: 'Object 3 \u00B7 Top drawer',
      title: 'The roll of members',
      paragraphs: ['One card per member. None has ever been handed back.'],
      link: { text: 'Yours is on top \u2192', to: '/antimeridian/membership' },
    },
    {
      label: 'Object 4 \u00B7 Unsealed',
      title: 'The unnumbered file',
      paragraphs: [
        'No number, no name on the tab. The wax was poured but never pressed.',
      ],
    },
  ] as readonly ObjectExhibit[],
  ledger: {
    label: 'Ledger \u00B7 Kept in one hand since 1906',
    title: 'Files issued',
    lines: [
      ['6 June 1906', 'Church founded. Rev. Josiah Marlowe received.'],
      ['1931', 'Rev. Augustin Hale received.'],
      ['1958', 'Rev. Silas Crane received.'],
      ['1984', 'Rev. Thomas Wren received.'],
      ['2003', 'East window. See File VII.'],
      ['2011', 'Pastor Elias Wren received.'],
    ] as readonly LedgerLine[],
    /** Date shown on the admitted row while the joined time is not yet known. */
    admittedPendingDate: 'recording\u2026',
    /** Builds the entry text of the final, live row. */
    admittedEntry: (fullName: string): string =>
      `${fullName} admitted. Seat confirmed.`,
    footnote: 'Five pastors received. The hand in the ledger never changes.',
  },
} as const;

export type ArchivesContent = typeof archivesContent;
