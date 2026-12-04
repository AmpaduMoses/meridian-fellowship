export interface TeamMember {
  name: string;
  role: string;
  from: string;
  bio: string;
  servingSince: number;
  image: string;
  alt: string;
  /** Used only in later phases. Must never be rendered, labelled or used as alt/title text. */
  revealedRole: string;
}

export interface Belief {
  icon: 'belonging' | 'community' | 'devotion';
  title: string;
  line: string;
}

export interface AboutContent {
  heading: string;
  body: string;
  pastorName: string;
  pastorTitle: string;
  pastorTagline: string;
  pastorBio: string;
  servingSinceLabel: string;
  pastorImage: string;
  pastorAlt: string;
  teamHeading: string;
  viewPhotoLabel: string;
  closeLightboxLabel: string;
  team: readonly TeamMember[];
  beliefsHeading: string;
  beliefs: readonly Belief[];
  welcomeNote: {
    text: string;
    signature: string;
    signatureRole: string;
  };
}

export const aboutContent: AboutContent = {
  heading: 'Who We Are',
  body: 'The Meridian Fellowship is a community of seekers, believers, and those still finding their way. Founded on the principle that every person carries an unrealised purpose, we walk together toward the light. Our doors are open to all — but our fellowship is for those who are truly ready.',
  pastorName: 'Pastor Elias Wren',
  pastorTitle: 'Founding Pastor',
  pastorTagline: 'A faith that is truly lived.',
  pastorBio: 'Has faithfully served Meridian for as long as anyone can remember.',
  servingSinceLabel: 'Serving since',
  pastorImage: '/images/pastor.webp',
  pastorAlt: 'Portrait of Pastor Elias Wren, founding pastor of The Meridian Fellowship',
  teamHeading: 'Our ministry team',
  beliefsHeading: 'What we believe',
  beliefs: [
    { icon: 'belonging', title: 'Belonging', line: 'There is a place here for everyone who walks through our doors.' },
    { icon: 'community', title: 'Community', line: 'We walk through life\'s joys and hard days together, side by side.' },
    { icon: 'devotion', title: 'Devotion', line: 'A faith lived out every day of the week, not just on Sundays.' },
  ],
  welcomeNote: {
    text: 'Whatever season of life you are in, you are welcome here. We would love to meet you, to hear your story and to pray with you. See you on Sunday.',
    signature: 'Elias Wren',
    signatureRole: 'Founding Pastor',
  },
  viewPhotoLabel: 'View full photo of',
  closeLightboxLabel: 'Close photo',
  team: [
    {
      name: 'Deacon Earl Whitlock',
      role: 'Pastoral Care',
      from: 'Macon, Georgia',
      bio: "Earl visits every new member at home, to make sure they're settling in.",
      servingSince: 1981,
      image: '/images/team-whitlock.webp',
      alt: 'Portrait of Deacon Earl Whitlock',
      revealedRole: 'Keeper of Records',
    },
    {
      name: 'Brother Dmitri Volkov',
      role: 'Worship & Music',
      from: 'Ivanovo, Russia',
      bio: "Dmitri leads our choir and the Friday Midnight Vigil.",
      servingSince: 1994,
      image: '/images/team-volkov.webp',
      alt: 'Portrait of Brother Dmitri Volkov',
      revealedRole: 'Choirmaster of the Vigil',
    },
    {
      name: 'Deacon Oluwatosin Akintola',
      role: 'Outreach & Missions',
      from: 'Lagos, Nigeria',
      bio: "Tosin brings Meridian to those who need it most.",
      servingSince: 1984,
      image: '/images/team-akintola.webp',
      alt: 'Portrait of Deacon Oluwatosin Akintola',
      revealedRole: 'The Hand of the Shepherd',
    },
    {
      name: 'Brother Park Ji-hoon',
      role: 'Youth & Young Adults',
      from: 'Busan, South Korea',
      bio: "Our twins make every young newcomer feel instantly at home.",
      servingSince: 2020,
      image: '/images/team-park-jihoon.webp',
      alt: 'Portrait of Brother Park Ji-hoon',
      revealedRole: 'Keeper of the Way In',
    },
    {
      name: 'Brother Park Ji-hyun',
      role: 'Youth & Young Adults',
      from: 'Busan, South Korea',
      bio: "Our twins make every young newcomer feel instantly at home.",
      servingSince: 2020,
      image: '/images/team-park-jihyun.webp',
      alt: 'Portrait of Brother Park Ji-hyun',
      revealedRole: 'Keeper of the Way Out',
    },
    {
      name: 'Sister Lucia Benedetti',
      role: 'Hospitality & Welcome',
      from: 'Florence, Italy',
      bio: "Lucia is the first smile you'll see at Meridian.",
      servingSince: 1998,
      image: '/images/team-benedetti.webp',
      alt: 'Portrait of Sister Lucia Benedetti',
      revealedRole: 'Intake',
    },
  ],
};
