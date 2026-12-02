/**
 * Canon for the archive: one source for names, titles and file numbers.
 * Paths follow the route map in design.md (`/antimeridian/...`), matching
 * `archivePath()` from src/features/archive/routes.ts. Literal strings are used
 * here so this content module has no dependency on the routes module.
 * LIGHTBEARERS is intentionally absent: it is derived from aboutContent.
 */

/** Sample visitor name, shown wherever the archive addresses the reader. */
export const VISITOR = 'Sarah Collins';

/** Where "To morning" goes: the church's public homepage. */
export const CHURCH_HOME = '/';

/** The nine files, in order. */
export const FILES = [
  { file: 'I', title: 'Archives', to: '/antimeridian/archives', note: "The archivist's desk. Everything else is filed from here." },
  { file: 'II', title: 'Writings', to: '/antimeridian/writings', note: 'Your initiation record, typed before you arrived.' },
  { file: 'III', title: 'Rituals', to: '/antimeridian/rituals', note: 'The altar room. Four instruments and one order of service.' },
  { file: 'IV', title: 'Correspondence', to: '/antimeridian/correspondence', note: 'Letters written here. Very few of them left the building.' },
  { file: 'V', title: 'The Shepherds', to: '/antimeridian/shepherds', note: 'Five pastors. Five portraits. Look at the hands.' },
  { file: 'VI', title: 'The Lightbearers', to: '/antimeridian/lightbearers', note: 'Seven who carry it. In ceremonial dress.' },
  { file: 'VII', title: 'The Exposed', to: '/antimeridian/exposed', note: 'Everything the town nearly worked out, pinned to one wall.' },
  { file: 'VIII', title: 'The Mirror Room', to: '/antimeridian/mirror-room', note: 'Do not open. Do not look for long.' },
  { file: 'IX', title: 'Membership', to: '/antimeridian/membership', note: 'One card per member. None has ever been handed back.' },
] as const;

export type FilePath = (typeof FILES)[number]['to'];

export function fileLabel(to: FilePath): string {
  const f = FILES.find((x) => x.to === to);
  return f ? `File ${f.file}` : '';
}

/** The Shepherd under his five names. Only his eyes and his gold signet ring never change. */
export const SHEPHERDS = [
  { name: 'Rev. Josiah Marlowe', years: '1906–1931' },
  { name: 'Rev. Augustin Hale', years: '1931–1958' },
  { name: 'Rev. Silas Crane', years: '1958–1984' },
  { name: 'Rev. Thomas Wren', years: '1984–2011' },
  { name: 'Pastor Elias Wren', years: '2011–present' },
] as const;

export const DOSSIER_HEADINGS = [
  'At a glance',
  'The story',
  'What they do in the church',
  'Known for',
  'Capable of',
] as const;
