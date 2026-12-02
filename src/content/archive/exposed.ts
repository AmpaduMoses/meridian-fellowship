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
  { id: 'c1931', l: 2, t: 1, w: 24, tilt: -2 }, // top left
  { id: 'c1958', l: 74, t: 1, w: 24, tilt: 1 }, // top right
  { id: 'c1983', l: 2, t: 34, w: 24, tilt: -1 }, // Ruth, left
  { id: 'sameMan', l: 36, t: 36, w: 28, tilt: -1 }, // the hub, centre
  { id: 'c1984', l: 66, t: 58, w: 24, tilt: 2 }, // Daniel Price, lower right
  { id: 'c2009', l: 34, t: 68, w: 24, tilt: -2 }, // bottom
];

/** Approximate rendered height of the hub card, percent of the wall box. */
export const HUB_HEIGHT = 14;

export interface WallThread {
  readonly from: Exclude<WallPinId, 'sameMan'>;
  /** Every thread ends at the centre of the hub card. */
  readonly to: 'sameMan';
}

/** Exactly five threads, one per clipping, all running to the hub. */
export const THREADS: readonly WallThread[] = [
  { from: 'c1931', to: 'sameMan' },
  { from: 'c1958', to: 'sameMan' },
  { from: 'c1983', to: 'sameMan' },
  { from: 'c1984', to: 'sameMan' },
  { from: 'c2009', to: 'sameMan' },
];
export interface Clipping {
  readonly id: Exclude<WallPinId, 'sameMan'>;
  readonly date: string;
  readonly headline: string;
  readonly body?: string;
  /** Scanned clipping, from public/images. */
  readonly image: string;
  readonly width: number;
  readonly height: number;
  /** Descriptive alt text. The scan carries the visible text. */
  readonly alt: string;
}

export const CLIPPINGS: readonly Clipping[] = [
  {
    id: 'c1931',
    date: '14 Mar 1931',
    headline: 'Local church linked to three disappearances',
    body: 'Rev. Augustin Hale declines comment.',
    image: '/images/gazette-1931.webp',
    width: 1086,
    height: 1448,
    alt: 'Ashford Cross Gazette clipping, 14 March 1931: Local church linked to three disappearances. Rev. Augustin Hale declines comment.',
  },
  {
    id: 'c1958',
    date: '2 Nov 1958',
    headline: 'MISSING: Eleanor Marsh, 22',
    body: 'Last seen walking to the Midnight Vigil.',
    image: '/images/gazette-1958-eleanor.webp',
    width: 1086,
    height: 1448,
    alt: 'Ashford Cross Gazette clipping, 2 November 1958: MISSING, Eleanor Marsh, 22. Last seen walking to the Midnight Vigil.',
  },
  {
    id: 'c1983',
    date: '9 Oct 1983',
    headline: 'Have you seen Ruth? Ruth Akintola, 19',
    image: '/images/gazette-1983-ruth.webp',
    width: 1086,
    height: 1448,
    alt: 'Ashford Cross Gazette clipping, 9 October 1983: Have you seen Ruth? Ruth Akintola, 19.',
  },
  {
    id: 'c1984',
    date: '21 Jun 1984',
    headline: 'Gazette reporter vanishes after Meridian investigation',
    body: 'Daniel Price\u2019s notes held photos of five pastors across seventy years, with the same eyes and the same ring.',
    image: '/images/gazette-1984-daniel.webp',
    width: 1046,
    height: 1600,
    alt: 'Ashford Cross Gazette clipping, 21 June 1984: Gazette reporter vanishes after Meridian investigation. Daniel Price\u2019s notes held photos of five pastors across seventy years, with the same eyes and the same ring.',
  },
  {
    id: 'c2009',
    date: '3 Apr 2009',
    headline: 'Former member: \u201CThey ask if anyone would miss you\u201D',
    image: '/images/gazette-2009.webp',
    width: 1086,
    height: 1448,
    alt: 'Ashford Cross Gazette clipping, 3 April 2009: Former member, \u201CThey ask if anyone would miss you\u201D.',
  },
];

export const CLIPPING_LIGHTBOX = {
  viewLabel: 'View full clipping:',
  closeLabel: 'Close clipping',
} as const;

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
