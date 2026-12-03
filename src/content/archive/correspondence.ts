/**
 * Copy for the Correspondence page, File IV (Requirements 16.9, 31.1).
 * Lucia's three notes are taken character for character from the reference
 * correspondence.tsx, including the scripture lines, which are deliberately
 * paraphrased or misquoted in the source. Do not "correct" them.
 */
import { fileLabel } from './lore';

export interface LuciaNote {
  readonly body: string;
  readonly verse: string;
}

export const LUCIA_NOTES: readonly LuciaNote[] = [
  {
    body: 'You are not the first to notice. Something is wrong here, and you are right to be afraid. I can help you get out, but not yet. They watch the doors. Trust no one at the welcome table. Wait for my next note.',
    verse: "'The truth shall set you free.' (John 8:32)",
  },
  {
    body: 'There is a way out that they cannot follow. It is older than this church. At midnight, stand before the altar and make the sign of the cross the way the first martyrs did, upside down: touch your chest first, then your forehead, then right, then left. Say nothing. Do not look back.',
    verse: "'Knock, and the door shall open for you.' (Matthew 7:7)",
  },
  {
    body: 'Tonight. Everyone else will be at the Vigil. It must be the reversed sign, chest first, or the door will not open. I will be waiting on the other side.',
    // Deliberate clue: this verse intentionally has NO scripture reference.
    verse: "'Whosoever shall lose his life shall find it.'",
  },
];

/* ------------------------------------------------------------------ */
/* Page heading and captions (Requirements 15.2, 31.1)                 */
/* ------------------------------------------------------------------ */

export const CORRESPONDENCE_HEADING = {
  eyebrow: `${fileLabel('/antimeridian/correspondence')} · Opened, read, kept`,
  title: 'Correspondence',
  intro:
    'Five hands. One could not post her letter, one kept a ledger, one is lying, one made an offer, and one wrote it all down anyway.',
  metaDescription:
    "File IV. Ruth's last letter, Earl's ledger, three unsigned notes, a letter from Rev. Thomas Wren and Martha's notebook.",
} as const;

export const CORRESPONDENCE_LABELS = {
  ruth: "1 · Ruth's last letter · Never posted",
  ledger: "2 · Earl's ledger · 1983",
  notes: '3 · Three notes · Unsigned',
  wren: '4 · Rev. Thomas Wren to Lucia · 1997',
  notebook: "5 · Martha's notebook · Hidden inside a hollowed-out hymn book",
} as const;

export const CORRESPONDENCE_CAPTIONS = {
  ruth: 'Lined airmail paper, blue ink. There is no stamp. It was never posted.',
  notes: 'A small slanted copperplate in black ink. A pressed herb is taped to the corner of each.',
  notebook: 'A small black notebook, plain blue biro, a shaky hand.',
} as const;

/** Accessible names of the two shard triggers on this page (Requirements 15.7, 15.8). */
export const CORRESPONDENCE_SHARD_LABELS = {
  brassSeal: 'Brass seal',
  onePlaceMore: 'one place more',
} as const;

/** Shard ids for the two triggers on this page. */
export const CORRESPONDENCE_SHARD_IDS = {
  brassSeal: 'the-kiss',
  onePlaceMore: 'the-last-supper',
} as const;

/* ------------------------------------------------------------------ */
/* Ruth's letter (Requirement 15.2)                                    */
/* ------------------------------------------------------------------ */

export const RUTH_LETTER = {
  place: 'Ashford Cross, Massachusetts,',
  date: '2nd October 1983.',
  salutation: 'My dear Brother Tosin,',
  paragraphs: [
    'I hope this letter finds you well, and that the army is feeding you better than Mama ever did. Please greet Mama for me and tell her I am eating, I promise.',
    'I know my last letters were short. Forgive me. So much has happened, and all of it good. I have found where I belong.',
    'You remember the church I told you about, the one a girl from my class invited me to? They have become my family here. Sister Martha brings me soup when I am tired from the wards. Deacon Earl came to see my room and wrote down everything I needed, even the things I was too shy to ask for. Nobody has ever taken such care of me, not since Papa.',
    'Reverend Crane says I should not write home so often, that the old life pulls at the new one like a hand on a sleeve. I think he is right, Tosin. I think I have been homesick for a family I already had, and did not know it.',
    "He asked about you, you know. He wanted to know your regiment, and whether you are a good soldier. I told him you are the best. He smiled and said, 'Then we must meet him.'",
    'On Friday I will go to the Midnight Vigil for the first time. They say after the Vigil you are never alone again.',
    'I am not lost, Brother. Please do not worry, and please do not come looking. You will understand one day. I know you will.',
  ],
  closing: 'Your sister always,',
  signature: 'Ruth',
} as const;

/* ------------------------------------------------------------------ */
/* Earl's ledger (Requirement 15.3)                                    */
/* ------------------------------------------------------------------ */

export interface LedgerRow {
  readonly name: string;
  /** Empty string means the cell is blotted out on the page. */
  readonly address: string;
  readonly livesWith: string;
  readonly missed: string;
}

export const EARL_LEDGER = {
  heading: 'Keeper of Records · 1983',
  columns: {
    name: 'Name',
    address: 'Address',
    livesWith: 'Lives with',
    missed: 'Would anyone miss them?',
  },
  blotted: {
    address: 'Address blotted out',
    livesWith: 'Living arrangements blotted out',
  },
} as const;

export const EARL_ROWS: readonly LedgerRow[] = [
  { name: 'Margaret Ellis', address: '14 Mill Row', livesWith: 'Alone', missed: 'Probably not.' },
  {
    name: 'James Okoro',
    address: 'Room 6, Elm Street boarding house',
    livesWith: 'No one',
    missed: 'No.',
  },
  { name: 'Ruth Akintola', address: '', livesWith: '', missed: 'Yes. Brother. Soldier. Bring him.' },
  { name: 'Clara Venn', address: '3 Chapel Lane', livesWith: 'Her mother (ill)', missed: 'Not for long.' },
];

/* ------------------------------------------------------------------ */
/* Thomas Wren's letter to Lucia (Requirement 15.4)                    */
/* ------------------------------------------------------------------ */

export const WREN_LETTER = {
  letterhead: 'The Meridian Fellowship',
  address: 'Church Street, Ashford Cross, Massachusetts.',
  date: '11th September 1997.',
  salutation: 'Miss Benedetti,',
  paragraphs: [
    'You do not know me, but I have known of you for some time. I was sorry to read of your loss on the lake. Water keeps its secrets better than people do, and better than the police.',
    'Your grandmother would be proud. You learned faster than she did.',
    'When you are ready, there is a place for you.',
  ],
  closing: 'Yours in the light,',
  signature: 'Rev. Thomas Wren',
  postscript: 'P.S. Bring the book.',
} as const;

/* ------------------------------------------------------------------ */
/* Martha's notebook, 17 items (16 entries plus 1 Kings verse) (Requirements 15.6, 15.7, 15.8)       */
/* Verse entries are exact KJV. Do not alter.                          */
/* ------------------------------------------------------------------ */

export interface NotebookEntry {
  readonly date?: string;
  readonly text: string;
  /** Present on verse entries; rendered as a blockquote with the reference. */
  readonly verse?: string;
  /** Present on the supper entry: carries the `the-last-supper` shard trigger. */
  readonly shard?: {
    readonly id: 'the-last-supper';
    readonly before: string;
    readonly trigger: string;
    readonly after: string;
  };
}

export const MARTHA_ENTRIES: readonly NotebookEntry[] = [
  {
    date: '6 April 1958',
    text: 'Baptised in the river today by Rev. Crane. The water was so cold. I felt clean. He held me under a moment longer than the others.',
  },
  {
    date: '2 November 1958',
    text: 'Eleanor did not come home from the Vigil. Rev. Crane says she has gone on ahead. Gone on ahead of what?',
  },
  {
    text: "Beware of false prophets, which come to you in sheep's clothing, but inwardly they are ravening wolves.",
    verse: 'Matthew 7:15',
  },
  {
    date: '9 October 1983',
    text: 'The Nigerian girl, Ruth, is gone. I brought her soup on Tuesday. Her poster is in the Gazette.',
  },
  {
    date: '15 January 1984',
    text: "Rev. Crane has gone and Rev. Thomas Wren has come. Everyone says how young and strong the new pastor is. I held his hand at the door. The same ring. The same cold hand. He looked at me as if to say, 'You know.' I said nothing. God forgive me, I said nothing.",
  },
  {
    date: '18 June 1984',
    text: "The reporter, Mr Price, came to my door last week and asked about the photographs. Today he did not come to work, and nobody can find him. Ruth's brother drove the van last night.",
  },
  {
    text: 'And no marvel; for Satan himself is transformed into an angel of light.',
    verse: '2 Corinthians 11:14',
  },
  {
    date: '14 November 1998',
    text: 'A new sister has come to the welcome table, from Italy. Everyone loves her tea. I pour mine into the plant pot. Yesterday a mother came looking for her son, and the new sister showed her a letter in Pastor\'s hand saying he had gone on ahead. Pastor never wrote it. I watched her write it.',
  },
  {
    text: "So she wrote letters in Ahab's name, and sealed them with his seal, and sent the letters unto the elders and to the nobles that were in his city, dwelling with Naboth.",
    verse: '1 Kings 21:8',
  },
  {
    date: 'Every Wednesday',
    text: 'We lay one place more than we are at supper. Every week it has been used.',
    shard: {
      id: 'the-last-supper',
      before: 'We lay ',
      trigger: 'one place more',
      after: ' than we are at supper. Every week it has been used.',
    },
  },
  {
    date: '18 September 2011',
    text: 'Pastor Thomas retired today. He told us his son, Elias, would take the church. Nobody has ever met this son. Nobody has ever heard Thomas speak of a wife.',
  },
  {
    date: '25 September 2011',
    text: "I met the son today. He has his father's ring. He has his father's hands. He has the little white scar across the left knuckle that Thomas has, that Crane had, that the man who baptised me had in 1958. He writes his W the same way. He asked how my knees were. Thomas asked me that, last Sunday. It is not his son. It was never his son.",
  },
  {
    text: 'Jesus Christ the same yesterday, and to day, and for ever.',
    verse: 'Hebrews 13:8',
  },
  {
    text: 'Only one is meant to stay the same forever, and it is not him.',
  },
  {
    date: 'Last entry, undated',
    text: 'If you have found this, you have noticed too. Do not trust any note that misquotes the Word. Do not make the sign upside down. Make it the true way, as it was given: forehead, chest, left, right.',
  },
  {
    text: 'Beloved, believe not every spirit, but try the spirits whether they are of God: because many false prophets are gone out into the world.',
    verse: '1 John 4:1',
  },
  {
    text: 'And ye shall know the truth, and the truth shall make you free.',
    verse: 'John 8:32',
  },
];

/* ------------------------------------------------------------------ */
/* Minutes and "Left on the table" (Requirement 15.9)                  */
/* ------------------------------------------------------------------ */

export interface MinuteSegment {
  readonly text: string;
  /** True when the segment is struck through on the page. */
  readonly struck?: boolean;
}

export const MINUTES = {
  eyebrow: 'Minutes for the daylight side',
  title: 'The minutes',
  items: [
    [{ text: 'Friday Midnight Vigil. Attendance ' }, { text: '42', struck: true }, { text: ' 41. No incidents.' }],
    [
      { text: 'The east window was damaged ' },
      { text: 'from the inside', struck: true },
      { text: ' by weather. Repairs are in hand.' },
    ],
    [{ text: 'Nothing further to report.' }],
  ] as readonly (readonly MinuteSegment[])[],
  stamp: 'Approved for the daylight side',
} as const;

export interface TableObject {
  readonly label: string;
  readonly title: string;
  readonly body: string;
  /** Optional extra line rendered in the blood-red accent. */
  readonly accent?: string;
}

export const LEFT_ON_THE_TABLE = {
  title: 'Left on the table',
  objects: [
    {
      label: 'Object 1',
      title: 'An envelope',
      body: 'Addressed to Brother Tosin, in Ruth\u2019s hand. No stamp. The flap has been steamed open and pressed shut again, carefully.',
    },
    {
      label: 'Object 2',
      title: 'The seal',
      body: 'Brass, for pressing wax. The sun on it is cut the right way up; it only prints upside down.',
    },
    {
      label: 'Object 3',
      title: 'Spectacles',
      body: 'Wire frames. Nobody here wears them. Looked through, every page reads the same.',
    },
    {
      label: 'Object 4',
      title: 'A bundle, tied',
      body: 'Forty-one letters in forty-one hands, all beginning the same way and all stopping at the same word.',
      accent: 'Because.',
    },
  ] as readonly TableObject[],
} as const;
