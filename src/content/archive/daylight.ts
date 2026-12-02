/**
 * Copy for the Daylight page, the escape ending (Requirement 28). Strings come
 * from the reference daylight.tsx. The one deliberate change is the callout:
 * the reference named a real organisation, and this project is fiction only,
 * so the callout points to kinds of people and services instead.
 *
 * `CHURCH_HOME` (the "To morning" target) is exported from `./lore`.
 */

export interface WarningSign {
  readonly title: string;
  readonly line: string;
}

export interface DaylightContent {
  readonly meta: {
    readonly title: string;
    readonly description: string;
  };
  readonly eyebrow: string;
  readonly title: string;
  /** Essay paragraphs before the warning-signs heading. */
  readonly introParagraphs: readonly string[];
  readonly warningSignsHeading: string;
  /** The callout box after the warning signs. */
  readonly callout: string;
  /** Closing paragraph after the callout. */
  readonly closing: string;
  readonly beThatPerson: string;
  readonly toMorningLabel: string;
}

/** The five warning signs, in order. Apostrophes and quotes are typographic. */
export const WARNING_SIGNS: readonly WarningSign[] = [
  {
    title: 'Too much love, too fast.',
    line: 'Flattery, attention and belonging before they really know you.',
  },
  {
    title: 'Slowly cutting you off.',
    line: 'Your old friends “don’t understand you”. Your family is “holding you back”.',
  },
  {
    title: 'One leader who can’t be questioned.',
    line: 'Doubt is treated as betrayal.',
  },
  {
    title: 'Secrets.',
    line: 'Things you mustn’t tell outsiders, and rules that only appear once you’re inside.',
  },
  {
    title: 'Leaving becomes frightening.',
    line: 'Guilt, shame, threats, or a “way out” that is really another trap.',
  },
];

export const daylightContent: DaylightContent = {
  meta: {
    title: 'You Got Out',
    description: 'It felt like love. It was a list. Five warning signs, and a calm way forward.',
  },
  eyebrow: 'YOU GOT OUT',
  title: 'It felt like love. It was a list.',
  introParagraphs: [
    'Meridian isn\u2019t real. The people who build places like it are.',
    'Look back at what just happened to you. A friendly website. A warm welcome. Questions that felt caring: Do you live alone? Who would you call in an emergency? Would anyone notice if you didn\u2019t come home? Each one was really asking the same thing: would anyone miss you?',
    'That is how it works in real life. Cults, scammers and groomers rarely look dangerous at first. They look like a family, a church, a mentor, a community that finally understands you. They look for people at turning points: a move, a breakup, grief, illness, a new country, a lonely season. Being lonely isn\u2019t a weakness. It\u2019s simply the door they knock on.',
  ],
  warningSignsHeading: 'The warning signs are usually the same',
  callout:
    'If any of this sounds familiar, for you or someone you love, talk to someone outside the group: a friend, family member, doctor or counsellor. Counsellors and support services who specialise in high-control groups can help people who are trying to leave, and the families waiting for them.',
  closing:
    'And if someone you know has gone quiet, call them. Ask how they really are. Sometimes the only thing standing between a person and a place like Meridian is one person who would miss them.',
  beThatPerson: 'Be that person.',
  toMorningLabel: 'To morning',
};

/** Fade timings in milliseconds (Requirement 28.6, 28.8). Reduced motion uses 0. */
export const DAYLIGHT_TIMING = {
  /** Dark cover to ivory page on mount. */
  coverFadeMs: 2000,
  /** Fade to white after "To morning", before navigating. */
  toMorningFadeMs: 1500,
} as const;
