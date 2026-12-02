/**
 * Copy and wall geometry for the Exposed page, File VII (Requirements 17 and 18).
 * Clipping text is taken character for character from the reference exposed.tsx.
 */

export type WallPinId = 'c1931' | 'c1958' | 'c1983' | 'sameMan' | 'c1984' | 'c2009';

export interface WallPin {
  readonly id: WallPinId;
  /** Left edge, percent of the wall box. */
  readonly l: number;
  /** Top edge, percent of the wall box. */
  readonly t: number;
  /** Width, percent of the wall box. */
  readonly w: number;
  /** Tilt in degrees. */
  readonly tilt: number;
}

export const PINS: readonly WallPin[] = [
  { id: 'c1931', l: 1, t: 1, w: 27, tilt: -2 },
  { id: 'c1958', l: 36.5, t: 0, w: 27, tilt: 1 },
  { id: 'c1983', l: 72, t: 2, w: 27, tilt: -1 }, // Ruth
  { id: 'sameMan', l: 36, t: 39, w: 28, tilt: -1 },
  { id: 'c1984', l: 3, t: 56, w: 29, tilt: 2 }, // Daniel Price
  { id: 'c2009', l: 68, t: 58, w: 29, tilt: -2 },
];

export interface WallThread {
  readonly from: WallPinId;
  readonly to: WallPinId;
}

/** Exactly five threads, pin to pin, in date order. The Thread_Knot sits on the last one. */
export const THREADS: readonly WallThread[] = [
  { from: 'c1931', to: 'c1958' },
  { from: 'c1958', to: 'c1983' },
  { from: 'c1983', to: 'sameMan' },
  { from: 'sameMan', to: 'c1984' },
  { from: 'c1984', to: 'c2009' },
];

export interface Clipping {
  readonly id: Exclude<WallPinId, 'sameMan'>;
  readonly date: string;
  readonly headline: string;
  readonly body?: string;
}

export const CLIPPINGS: readonly Clipping[] = [
  {
    id: 'c1931',
    date: '14 Mar 1931',
    headline: 'Local church linked to three disappearances',
    body: 'Rev. Augustin Hale declines comment.',
  },
  {
    id: 'c1958',
    date: '2 Nov 1958',
    headline: 'MISSING: Eleanor Marsh, 22',
    body: 'Last seen walking to the Midnight Vigil.',
  },
  {
    id: 'c1983',
    date: '9 Oct 1983',
    headline: 'Have you seen Ruth? Ruth Akintola, 19',
  },
  {
    id: 'c1984',
    date: '21 Jun 1984',
    headline: 'Gazette reporter vanishes after Meridian investigation',
    body: 'Daniel Price\u2019s notes held photos of five pastors across seventy years, with the same eyes and the same ring.',
  },
  {
    id: 'c2009',
    date: '3 Apr 2009',
    headline: 'Former member: \u201CThey ask if anyone would miss you\u201D',
  },
];

export const CLIPPING_MASTHEAD = 'The Ashford Cross Gazette';

export interface SameManCard {
  readonly headline: string;
  readonly body: string;
  readonly hint: string;
}

export const SAME_MAN: SameManCard = {
  headline: 'HE IS THE SAME MAN',
  body: 'Five pastors. The same eyes. The same ring.',
  hint: 'SOMETHING GLINTS WHERE THE THREADS MEET',
};

export interface ThreadKnotCopy {
  readonly label: string;
  readonly labelRecovered: string;
  readonly panelId: 'the-trial';
}

export const THREAD_KNOT: ThreadKnotCopy = {
  label: 'A knot in the red thread',
  labelRecovered: 'A knot in the red thread. Shard recovered.',
  panelId: 'the-trial',
};

export const EXPOSED_HEADING = {
  eyebrow: 'File VII \u00B7 The east corridor',
  title: 'The Exposed',
  intro:
    'One wall, clippings from The Ashford Cross Gazette, and a spool of red thread. Somebody got very close.',
} as const;

export interface TableExhibit {
  readonly label: string;
  readonly title: string;
  readonly paragraphs: readonly string[];
  /** Index of a paragraph rendered in blood red, if any. */
  readonly emphasisIndex?: number;
}

export const TABLE_EXHIBITS: readonly TableExhibit[] = [
  {
    label: 'On the table',
    title: 'The thread',
    paragraphs: ['Most of the spool is gone. The loose end has been cut, not broken.'],
  },
  {
    label: 'On the table',
    title: 'The scissors',
    paragraphs: ['Left open. Whoever was cutting stopped halfway through a headline.'],
  },
  {
    label: 'On the wall, low down',
    title: 'A tally',
    paragraphs: ['Scratched into the plaster: six marks, and a seventh begun.', 'The seventh is fresh.'],
    emphasisIndex: 1,
  },
];
