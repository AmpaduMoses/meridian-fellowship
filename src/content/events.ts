export interface EventContent {
  id: 'sunday' | 'choir' | 'youth' | 'vigil';
  title: string;
  weekday: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  /** Vigil is "00:00 to" with no end time, on purpose. */
  time: string;
  line: string;
  /** Vigil only. Shown once the player is bound. */
  boundLine?: string;
  /** Path under public/. Undefined for the vigil (drawn candle instead). */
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
    image: '/images/congregation-light.webp',
    imageAlt: 'A congregation gathered for Sunday worship',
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
    image: '/images/life-prayer-field.webp',
    imageAlt: 'Young people at prayer in a field',
  },
  {
    id: 'vigil',
    title: 'Friday Midnight Vigil',
    weekday: 5,
    time: '00:00 to',
    line: 'Members only. Every week since 1906.',
    boundLine: "We've saved you a seat.",
  },
];
