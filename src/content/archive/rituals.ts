/**
 * Copy for the Rituals page, File III (Requirement 14). Strings are taken
 * character for character from the reference rituals.tsx.
 */
import { fileLabel } from './lore';

export interface Instrument {
  readonly name: string;
  readonly numeral: 'I' | 'II' | 'III' | 'IV';
  readonly use: string;
  readonly note: string;
  /** Image path, or null to render the CSS Placeholder (Requirement 30.5). */
  readonly image: string | null;
}

export interface VigilStep {
  readonly time: string;
  readonly step: string;
}

export const instruments: readonly Instrument[] = [
  {
    name: 'The Chalice',
    numeral: 'I',
    use: 'Passed to the left',
    note: 'Tarnished silver, never polished. Wine only. That is what the ledger says.',
    image: '/images/rituals/ritual-chalice.webp',
  },
  {
    name: 'The Dagger',
    numeral: 'II',
    use: 'Shown, never drawn',
    note: 'Kept sheathed. The sheath is a good deal newer than the blade.',
    image: '/images/rituals/ritual-dagger.webp',
  },
  {
    name: 'The Bell',
    numeral: 'III',
    use: 'Rung once',
    note: 'Count the echoes afterwards. There is always one more than there should be.',
    image: '/images/rituals/ritual-bell.webp',
  },
  {
    name: 'The Hourglass',
    numeral: 'IV',
    use: 'Turned by the newest',
    note: 'Red sand, and it runs upward. Turned in 1906 and, by every account, still running.',
    image: '/images/rituals/ritual-hourglass.webp',
  },
];

export const vigilSteps: readonly VigilStep[] = [
  { time: '00:00', step: 'The bell is rung once, and not answered.' },
  { time: '00:06', step: 'The chalice goes round to the left. It comes back fuller.' },
  { time: '00:19', step: 'The dagger is shown to the newest member. It has never been needed.' },
  { time: '00:40', step: 'The hourglass is turned by whoever joined last.' },
  { time: '\u2014', step: 'The vigil ends when the sand does. It has not ended yet.' },
];

export interface RegisterRow {
  readonly name: string;
  readonly entered: string;
  readonly remark: string;
}

export const registerRows: readonly RegisterRow[] = [
  { name: 'Giuseppe Moretti', entered: '4 Jan 1931', remark: 'Received' },
  { name: "Bridget O'Rourke", entered: '18 Jan 1931', remark: 'Baptised. Held under longer.' },
  { name: 'Stanisław Nowak', entered: '1 Feb 1931', remark: 'Sings at the Vigil' },
  { name: 'Hanna Lindqvist', entered: '15 Feb 1931', remark: 'Asks too many questions' },
  { name: 'Manuel Pereira', entered: '22 Feb 1931', remark: 'Lodging alone. Suitable.' },
  { name: 'Yusuf Haddad', entered: '1 Mar 1931', remark: 'Writes home. Letters kept.' },
  { name: 'António Lopes', entered: '1 Mar 1931', remark: 'Would not be missed' },
  { name: 'Walter Pryce', entered: '7 Mar 1931', remark: 'Departed' },
  { name: 'Agnes Holloway', entered: '7 Mar 1931', remark: 'Departed' },
  { name: 'Henry Doyle', entered: '7 Mar 1931', remark: 'Departed' },
];

/** Page-level copy for the Rituals page (Requirement 14). */
export const ritualsPage = {
  metaTitle: 'Rituals',
  metaDescription:
    'File III. The altar room: four instruments, the Midnight Vigil, the Rite of Departure and the 1931 register.',
  eyebrow: `${fileLabel('/antimeridian/rituals')} \u00B7 The altar room \u00B7 Fridays, 00:00`,
  title: 'Rituals',
  intro:
    'Four instruments on a red cloth. Each is used once a week, and has been every week since 6 June 1906.',
  instrumentLabel: 'Instrument',
  instrumentAlt: (name: string): string => `${name} on the altar cloth, lit by a single candle`,
  vigilTitle: 'Order of the Midnight Vigil',
  vigilFootnote: 'Members only. You are a member.',
  rite: {
    eyebrow: 'The rite that binds anyone who performs it',
    title: 'The Rite of Departure',
    description: 'The sign of the cross made upside down, chest first.',
    ordinals: ['First', 'Second', 'Third', 'Fourth'],
    performLabel: 'Perform the rite',
  },
  register: {
    eyebrow: 'Church register \u00B7 1931',
    title: 'Register of members',
    columns: { name: 'Name', entered: 'Entered', remark: 'Remark' },
    sentence:
      'Three names marked \u201CDeparted\u201D on 7 March. The Gazette reported them missing on 14 March, one week later.',
    signature: 'Rev. A. Hale',
    signedLabel: 'Signed',
  },
} as const;
