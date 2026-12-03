export interface ShepherdPortrait {
  name: string;
  years: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

/** In order, 1906 to the present. Shared by the homepage and the dark Shepherds page. */
export const shepherdPortraits: readonly ShepherdPortrait[] = [
  {
    name: 'Rev. Josiah Marlowe',
    years: '1906\u20131931',
    image: '/images/shepherd-1906-marlowe.webp',
    alt: 'Portrait of Rev. Josiah Marlowe, pastor from 1906 to 1931',
    width: 1122,
    height: 1402,
  },
  {
    name: 'Rev. Augustin Hale',
    years: '1931\u20131958',
    image: '/images/shepherd-1931-hale.webp',
    alt: 'Portrait of Rev. Augustin Hale, pastor from 1931 to 1958',
    width: 1122,
    height: 1402,
  },
  {
    name: 'Rev. Silas Crane',
    years: '1958\u20131984',
    image: '/images/shepherd-1958-crane.webp',
    alt: 'Portrait of Rev. Silas Crane, pastor from 1958 to 1984',
    width: 1122,
    height: 1402,
  },
  {
    name: 'Rev. Thomas Wren',
    years: '1984\u20132011',
    image: '/images/shepherd-1984-thomas-wren.webp',
    alt: 'Portrait of Rev. Thomas Wren, pastor from 1984 to 2011',
    width: 1122,
    height: 1402,
  },
  {
    name: 'Pastor Elias Wren',
    years: '2011\u2013present',
    image: '/images/pastor.webp',
    alt: 'Portrait of Pastor Elias Wren, pastor from 2011 to the present',
    width: 1120,
    height: 1400,
  },
];

export interface LifePhoto {
  label: string;
  caption: string;
  /** null until the file exists: an empty gold frame is shown instead. */
  image: string | null;
  alt: string;
  width: number;
  height: number;
}

export const shepherdsHomeContent = {
  heading: 'Shepherds since 1906',
  intro: 'Five pastors have guided our fellowship since its founding.',
  lifeHeading: 'Life at Meridian',
  viewPhotoLabel: 'View full photo:',
  closeLightboxLabel: 'Close photo',
  emptyFrameLabel: 'Photograph coming soon:',
} as const;

export const lifePhotos: readonly LifePhoto[] = [
  {
    label: 'Summer baptisms',
    caption:
      'Calloway Pond, June. Eleven new members went into the water this year. Pastor Elias says the pond has never once been too cold.',
    image: '/images/life-baptism.webp',
    alt: 'Members of the fellowship being baptised in Calloway Pond in summer',
    width: 1536,
    height: 1024,
  },
  {
    label: 'Founding Day',
    caption:
      'Every 6 June since 1906, our ministry team gives thanks in the meadow behind the church for another year.',
    image: '/images/life-prayer-field.webp',
    alt: 'Members of the fellowship praying together in a field',
    width: 1600,
    height: 900,
  },
  {
    label: 'The Meridian Fellowship Choir',
    caption:
      'Directed by Brother Dmitri Volkov. Rehearsals Tuesdays at 7:30. No audition, just commitment.',
    image: '/images/life-choir.webp',
    alt: 'The Meridian choir singing together',
    width: 1600,
    height: 903,
  },
  {
    label: 'Pastoral Care',
    caption:
      "Deacon Earl Whitlock visiting Mrs. Agnes Pell, 84, the week after her husband's funeral. He brought a casserole, stayed for tea, and wrote down everything she'd need.",
    image: '/images/life-earl-visit.webp',
    alt: 'Deacon Earl Whitlock, notebook on his knee, talking with an elderly woman over tea in her living room',
    width: 1536,
    height: 1024,
  },
];
