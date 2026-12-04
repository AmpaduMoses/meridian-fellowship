export interface EventContent {
  id: 'sunday' | 'choir' | 'youth' | 'vigil';
  title: string;
  weekday: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  /** Vigil runs midnight to 03:00, like a real night vigil. */
  time: string;
  line: string;
  /** Vigil only. Shown once the player is bound. */
  boundLine?: string;
  /** Path under public/. If missing, the card falls back to a drawn candle. */
  image?: string;
  imageAlt?: string;
}

export const eventsHeading = 'Upcoming Events';

/** Order matters: Sunday, Tuesday, Saturday, Friday. */
export const EVENTS: readonly EventContent[] = [
  {
    id: 'sunday',
    title: 'Sunday Worship',
    weekday: 0,
    time: '10:00 to 11:30',
    line: 'O come, let us worship and bow down. (Psalm 95:6)',
    image: '/images/event-sunday.webp',
    imageAlt: 'Empty pews in morning sunlight, with an open hymnal and a folded card reserving one seat',
  },
  {
    id: 'choir',
    title: 'Choir Practice',
    weekday: 2,
    time: '19:30 to 21:00',
    line: 'Led by Brother Dmitri. No audition, just commitment.',
    image: '/images/event-choir.webp',
    imageAlt: 'White choir robes hanging on hooks in the vestry, with a new robe hanging apart at the end',
  },
  {
    id: 'youth',
    title: 'Youth Night',
    weekday: 6,
    time: '18:00 to 21:00',
    line: 'Come for dinner. Just once.',
    image: '/images/event-youth.webp',
    imageAlt: 'A long dinner table set in the church basement under string lights, with a high-backed chair at its head',
  },
  {
    id: 'vigil',
    title: 'Friday Midnight Vigil',
    weekday: 5,
    time: '00:00 to 03:00',
    line: 'Members only. Every week since 1906.',
    boundLine: "We've saved you a seat.",
    image: '/images/event-vigil.webp',
    imageAlt: 'One new candle freshly lit in the dark, in front of rows of old candles burned down to stubs',
  },
];
