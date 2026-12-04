/**
 * Copy and wall geometry for the Exposed page, File VII (Requirements 17 and 18).
 * Clipping text is taken character for character from the reference exposed.tsx.
 */
import { fileLabel } from './lore'

export type WallPinId =
  | 'c1931'
  | 'c1958'
  | 'c1983'
  | 'sameMan'
  | 'c1984'
  | 'c2009'
  | 'woman'
  | 's1918'
  | 's1967'
  | 's2003'
  | 'map';

export interface WallPin {
  readonly id: WallPinId;
  /** Left edge, percent of the wall box. */
  readonly l: number;
  /** Top edge, percent of the wall box. */
  readonly t: number;
  /** Width, percent of the wall box. */
  readonly w: number;
  /** Approximate rendered height, percent of the wall box. */
  readonly h: number;
  /** Tilt in degrees. */
  readonly tilt: number;
}

/**
 * The Hub sits in the centre. Its box includes the five-portrait strip with the red
 * circles. The clues ring around it: three down each side, one above and one below.
 * Every straight thread from a pin to the Hub centre clears every other card (see wall.test.ts).
 */
export const PINS: readonly WallPin[] = [
  { id: 'c1931', l: 2, t: 2, w: 18, h: 24, tilt: -2 }, // top left
  { id: 's1918', l: 43, t: 2, w: 14, h: 12, tilt: 1 }, // scrap, top centre
  { id: 'c1958', l: 80, t: 2, w: 18, h: 24, tilt: 1 }, // top right
  { id: 'c1983', l: 2, t: 34, w: 18, h: 24, tilt: -1 }, // Ruth, left
  { id: 'sameMan', l: 35, t: 36, w: 30, h: 22, tilt: -1 }, // the hub and portrait strip, centre
  { id: 's2003', l: 84, t: 34, w: 14, h: 12, tilt: 2 }, // scrap, right
  { id: 's1967', l: 4, t: 66, w: 14, h: 12, tilt: -1 }, // scrap, bottom left
  { id: 'c2009', l: 41, t: 72, w: 18, h: 24, tilt: -2 }, // bottom
  { id: 'c1984', l: 70, t: 66, w: 18, h: 24, tilt: 2 }, // Daniel Price, lower right
  { id: 'map', l: 20, t: 80, w: 18, h: 16, tilt: -2 }, // hand-drawn map of Ashford Cross, bottom left
];

/** Handwritten extras on the wall. Decorative, so each one is hidden from assistive tech. */
export const STICKY_NOTES: Readonly<Partial<Record<WallPinId, string>>> = {
  c1931: 'Three gone. Same church.',
  c1983: 'Who wrote \u201CBring him\u201D?',
  c2009: 'She got out. Why her?',
};

/**
 * Pinned photos sit on the corner of their clipping. Ruth's corner photo\n * (/images/ruth-akintola-1982-college.webp) is omitted until that file exists in public/images;\n * Daniel Price's 1984 report carries no corner photo so it never covers the article.\n */
export const PINNED_PHOTOS: Readonly<Partial<Record<WallPinId, { readonly src: string; readonly alt: string }>>> = {
  c1958: { src: '/images/eleanor-marsh-1958.webp', alt: 'Eleanor Marsh, 1958' },
  c1983: { src: '/images/ruth-akintola-1982-college.webp', alt: 'Ruth Akintola outside her nursing college, autumn 1982' },
};

export interface ScrapImage {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

/** Gazette scans for the three small scraps on the wall. */
export const SCRAP_IMAGES: Readonly<Partial<Record<WallPinId, ScrapImage>>> = {
  s1918: {
    src: '/images/gazette-1918.webp',
    alt: 'Ashford Cross Gazette, 12 November 1918: Influenza toll rises; church takes in orphans.',
    width: 1074,
    height: 1435,
  },
  s1967: {
    src: '/images/gazette-1967.webp',
    alt: 'Ashford Cross Gazette, 25 March 1967: Baptist church destroyed in Good Friday fire; pastor dies.',
    width: 1060,
    height: 1453,
  },
  s2003: {
    src: '/images/gazette-2003.webp',
    alt: 'Ashford Cross Gazette, 18 October 2003: Church\u2019s great window shattered overnight.',
    width: 976,
    height: 1366,
  },
};

export const MAP_COPY = {
  title: 'Ashford Cross',
  openLabel: 'Open the hand-drawn map of Ashford Cross',
  intro: 'A hand-drawn map of Ashford Cross, with a pin in each place a thread touches.',
} as const;

/** Approximate rendered height of the hub card with its portrait strip, percent of the wall box. */
export const HUB_HEIGHT = 22;
export type ThreadColour = 'red' | 'black';

export interface WallThread {
  readonly from: Exclude<WallPinId, 'sameMan'>;
  /** Every thread ends at the centre of the hub card. */
  readonly to: 'sameMan';
  /** Red is the missing. Black is where he has stood. */
  readonly colour: ThreadColour;
}

/**
 * Eight threads, all running to the hub. Five red: Eleanor (c1958), Ruth (c1983),
 * Daniel (c1984), the woman who got out (c2009) and the 1931 clipping. Three black:
 * the 1918, 1967 and 2003 scraps.
 */
export const THREADS: readonly WallThread[] = [
  { from: 'c1931', to: 'sameMan', colour: 'red' },
  { from: 'c1958', to: 'sameMan', colour: 'red' },
  { from: 'c1983', to: 'sameMan', colour: 'red' },
  { from: 'c1984', to: 'sameMan', colour: 'red' },
  { from: 'c2009', to: 'sameMan', colour: 'red' },
  { from: 's1918', to: 'sameMan', colour: 'black' },
  { from: 's1967', to: 'sameMan', colour: 'black' },
  { from: 's2003', to: 'sameMan', colour: 'black' },
];

export interface CaseCard {
  /** The pin that opens this card. The woman who got out is opened from 'c2009'. */
  readonly id: WallPinId;
  readonly title: string;
  readonly paragraphs: readonly string[];
  /** Pinned photo beside the clipping, from public/images. Absent for the woman who got out. */
  readonly photo?: string;
  readonly photoCaption?: string;
  /** Threads this card connects to, one line each. */
  readonly threadsTo?: readonly string[];
}

export const DANIEL_PHOTO_CAPTION = 'Daniel Price outside the church, June \u201984';

export const CASE_CARDS: readonly CaseCard[] = [
  {
    id: 'c1958',
    title: 'Eleanor Marsh',
    photo: '/images/eleanor-marsh-1958.webp',
    paragraphs: [
      'Eleanor Marsh, 22. Typist at the Ashford mill office. Sang alto in the church choir.',
      'Last seen on Church Street at 11:40 pm on Thursday 30 October 1958, walking to the Friday Midnight Vigil. In 1958 nobody led the Vigil but the Shepherd himself; Brother Dmitri wouldn\u2019t arrive for another thirty-six years.',
      'Rev. Silas Crane told her mother she had \u201Cgone on ahead\u201D. Sister Martha wrote the same words in her notebook that Sunday, with a question mark after them.',
      'That same month, Crane held a river baptism. Count the heads that go under the water in the photograph. Then count the ones that come up.',
    ],
    threadsTo: ['The Shepherds (Crane, 1958\u20131984)', 'Martha\u2019s notebook (2 November 1958)'],
  },
  {
    id: 'c1983',
    title: 'Ruth Akintola',
    photo: '/images/ruth-akintola-1983.webp',
    paragraphs: [
      'Ruth Akintola, 19. Nursing student from Lagos, on a scholarship to a college near Ashford Cross since 1982. Wrote home to her brother every Sunday.',
      'A girl from her class invited her to Meridian. The girl wore a plain iron ring. Ruth\u2019s letters grew warmer about a church that \u201Cfeels like family\u201D, then shorter, then strange. Her last one never got posted. The church filed it.',
      'Sister Martha brought her soup on a Tuesday. By the next Sunday she was gone.',
      'In the church\u2019s 1983 ledger, beside Ruth\u2019s name, in the column that asks Would anyone miss them?, someone wrote: Yes. Brother. Soldier. Bring him. Ruth was never the one they wanted.',
    ],
    threadsTo: ['Correspondence (Ruth\u2019s unsent letter)', 'The Lightbearers (Tosin, Earl)'],
  },
  {
    id: 'c1984',
    title: 'Daniel Price',
    photo: '/images/daniel-price-1984.webp',
    photoCaption: DANIEL_PHOTO_CAPTION,
    paragraphs: [
      'Daniel Price, Gazette reporter. In the spring of 1984 he started asking about two things: a Nigerian soldier who had come looking for his sister, and photographs of the church\u2019s pastors going back to 1906.',
      'The same eyes in every picture. The same gold signet ring.',
      'He knocked on Sister Martha\u2019s door the week before. On Monday 18 June 1984 he didn\u2019t come to work. The Gazette printed the story on the Thursday. His notes were never found.',
      'Martha wrote that Ruth\u2019s brother drove the church van that night.',
    ],
    threadsTo: ['The Shepherds (all five)', 'Martha\u2019s notebook (18 June 1984)', 'The Lightbearers (Tosin)'],
  },
  {
    id: 'c2009',
    title: 'The woman who got out',
    paragraphs: [
      'The woman who got out. The Gazette never printed her name, and I won\u2019t either. Member from 2005 to 2008. Moved to Ashford Cross alone, after a divorce, for a job at the hospital.',
      'She told the paper the questions came gently: Do you live alone? Who would you call? Would anyone notice? She said, \u201CThey ask if anyone would miss you.\u201D',
      'She got out because someone did. Her sister drove up from Connecticut every weekend for a month, sat in the church car park, and refused to leave without her.',
      'One person who would miss her. That was all it took.',
    ],
    threadsTo: ['The Daylight message', 'Earl\u2019s ledger column Would anyone miss them?'],
  },
  {
    id: 's1918',
    photo: '/images/gazette-1918.webp',
    title: '1918',
    paragraphs: [
      'A slip from the Gazette\u2019s death notices, with a pencil tally in the margin: \u201CEvery house Rev. Marlowe prayed in buried someone by Sunday. The church took in the orphans. Membership doubled that winter.\u201D',
    ],
  },
  {
    id: 's1967',
    photo: '/images/gazette-1967.webp',
    title: 'Good Friday, 1967',
    paragraphs: [
      'Baptist church across the river destroyed by fire; pastor dies.',
      'Investigator\u2019s note: \u201CRev. Crane preached at his funeral. Half the Baptist congregation joined Meridian by Easter.\u201D',
    ],
  },
  {
    id: 's2003',
    photo: '/images/gazette-2003.webp',
    title: '2003',
    paragraphs: [
      'Church\u2019s great window shattered overnight.',
      'Investigator\u2019s note: \u201CIt broke outward, from the inside. A member had tried to leave through it. The glass was found in the churchyard. He wasn\u2019t found at all.\u201D',
    ],
  },
];

export interface MapPin {
  readonly label: string;
  /** Left, percent of the map. */
  readonly x: number;
  /** Top, percent of the map. */
  readonly y: number;
}

/** Pins on the hand-drawn map of Ashford Cross. */
export const MAP_PINS: readonly MapPin[] = [
  { label: 'The church', x: 50, y: 42 },
  { label: 'The mill office (Eleanor)', x: 24, y: 28 },
  { label: 'The nursing college (Ruth)', x: 76, y: 24 },
  { label: 'The Gazette office (Daniel)', x: 36, y: 68 },
  { label: 'The hospital (the woman who got out)', x: 72, y: 66 },
  { label: 'Calloway Pond', x: 14, y: 78 },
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
  eyebrow: `${fileLabel('/antimeridian/exposed')} \u00B7 The east corridor`,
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
