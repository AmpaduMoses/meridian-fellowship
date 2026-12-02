/**
 * King James Version verses quoted by the Antimeridian archive.
 * Text is quoted exactly and must never be altered, abridged or paraphrased
 * (Requirements 15.11, 31.5, 32.1, 32.4). Lucia's in-fiction misquotations are
 * deliberately not stored here.
 */

export interface ScriptureVerse {
  readonly reference: string
  readonly text: string
}

export const VERSES = {
  luke8_17: {
    reference: 'Luke 8:17',
    text: 'For nothing is secret, that shall not be made manifest; neither any thing hid, that shall not be known and come abroad.',
  },
  corinthians1_13_12: {
    reference: '1 Corinthians 13:12',
    text: 'For now we see through a glass, darkly; but then face to face: now I know in part; but then shall I know even as also I am known.',
  },
  psalm139_12: {
    reference: 'Psalm 139:12',
    text: 'Yea, the darkness hideth not from thee; but the night shineth as the day: the darkness and the light are both alike to thee.',
  },
  john1_5: {
    reference: 'John 1:5',
    text: 'And the light shineth in darkness; and the darkness comprehended it not.',
  },
  john10_11: {
    reference: 'John 10:11',
    text: 'I am the good shepherd: the good shepherd giveth his life for the sheep.',
  },
  matthew10_26: {
    reference: 'Matthew 10:26',
    text: 'Fear them not therefore: for there is nothing covered, that shall not be revealed; and hid, that shall not be known.',
  },
  matthew7_15: {
    reference: 'Matthew 7:15',
    text: "Beware of false prophets, which come to you in sheep's clothing, but inwardly they are ravening wolves.",
  },
  corinthians2_11_14: {
    reference: '2 Corinthians 11:14',
    text: 'And no marvel; for Satan himself is transformed into an angel of light.',
  },
  hebrews13_8: {
    reference: 'Hebrews 13:8',
    text: 'Jesus Christ the same yesterday, and to day, and for ever.',
  },
  john1_4_1: {
    reference: '1 John 4:1',
    text: 'Beloved, believe not every spirit, but try the spirits whether they are of God: because many false prophets are gone out into the world.',
  },
  john8_32: {
    reference: 'John 8:32',
    text: 'And ye shall know the truth, and the truth shall make you free.',
  },
  psalm23_1: {
    reference: 'Psalm 23:1',
    text: 'The LORD is my shepherd; I shall not want.',
  },
  psalm46_10: {
    reference: 'Psalm 46:10',
    text: 'Be still, and know that I am God: I will be exalted among the heathen, I will be exalted in the earth.',
  },
  john11_35: {
    reference: 'John 11:35',
    text: 'Jesus wept.',
  },
  ruth1_16: {
    reference: 'Ruth 1:16-17',
    text: 'And Ruth said, Intreat me not to leave thee, or to return from following after thee: for whither thou goest, I will go; and where thou lodgest, I will lodge: thy people shall be my people, and thy God my God: Where thou diest, will I die, and there will I be buried: the LORD do so to me, and more also, if ought but death part thee and me.',
  },
} as const satisfies Record<string, ScriptureVerse>

export type VerseKey = keyof typeof VERSES
