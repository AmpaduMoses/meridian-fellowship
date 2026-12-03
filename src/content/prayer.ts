export interface PrayerCardContent {
  id: string;
  text: string;
  /** First name, initial or "anonymous". */
  by: string;
  year: number;
  month?: string;
  /** Shows the red Answered stamp. */
  answered?: boolean;
}

/** Ten pre-existing cards. The first six are verbatim from the brief. No year is after 2024. */
export const PRAYER_CARDS: readonly PrayerCardContent[] = [
  { id: 'grace-2024', text: "For my mum's operation on Tuesday.", by: 'Grace A.', year: 2024 },
  {
    id: 'r-1983',
    text: 'That my brother stops worrying about me. I am happy here.',
    by: 'R.',
    year: 1983,
    month: 'September',
    answered: true,
  },
  {
    id: 'martha-1998',
    text: 'For the new girl at the welcome table, that she settles in.',
    by: 'Martha K.',
    year: 1998,
    month: 'November',
  },
  { id: 'd-2019', text: 'That I find work, and somewhere to stay.', by: 'D.', year: 2019 },
  {
    id: 'anon-2009',
    text: "For my sister. She hasn't written.",
    by: 'anonymous',
    year: 2009,
    answered: true,
  },
  { id: 'h-2022', text: 'Thank you for the casserole, Deacon Earl.', by: 'H.', year: 2022 },
  { id: 'okafor-2021', text: "For Mr. Okafor's chest, that he sleeps through the night.", by: 'Ruth P.', year: 2021 },
  { id: 'tom-2023', text: 'For my exams in June. I have studied. I am still afraid.', by: 'Tom', year: 2023 },
  { id: 'l-2016', text: 'That the evenings feel shorter. I talk to the radio now.', by: 'L.', year: 2016 },
  { id: 'priya-2024', text: "For a new city that still doesn't know my name.", by: 'Priya', year: 2024 },
];

export const prayerPageContent = {
  title: 'Prayer',
  intro: 'A quiet wall of requests, kept by candlelight.',
  formHeading: 'Leave a prayer request. We read every one.',
  textLabel: 'Your prayer request',
  firstNameLabel: 'First name (optional)',
  submitLabel: 'Light a candle',
  emptyError: 'Please write your prayer request first.',
  confirmation: "We'll be praying for you, and we'll remember.",
  /** One candle per visitor: after lighting it, the form is gone. */
  litHeading: 'Your candle is lit.',
  litRule: 'One candle each. We pray over every one, every night, until it is answered.',
  /** Out-of-story note: fiction, so nothing real or personal. */
  fictionNote: "This site is a work of fiction. Please don't write anything real or personal here. Nothing is sent anywhere.",
  answeredLabel: 'Answered',
  yourCardBy: 'You',
  noNameBy: 'anonymous',
  maxLength: 500,
  maxNameLength: 40,
} as const;

export const prayerHomeCardContent = {
  heading: 'Leave a prayer request',
  text: 'We read every one.',
  linkLabel: 'Visit the prayer wall',
  href: '/prayer',
} as const;
