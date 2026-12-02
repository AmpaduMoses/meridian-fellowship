export interface TeamMember {
  name: string;
  role: string;
  from: string;
  image: string;
  alt: string;
  /** Used only in later phases. Must never be rendered, labelled or used as alt/title text. */
  revealedRole: string;
}

export interface AboutContent {
  heading: string;
  body: string;
  pastorName: string;
  pastorTitle: string;
  pastorTagline: string;
  pastorImage: string;
  pastorAlt: string;
  teamHeading: string;
  team: readonly TeamMember[];
}

export const aboutContent: AboutContent = {
  heading: 'Who We Are',
  body: 'The Meridian Fellowship is a community of seekers, believers, and those still finding their way. Founded on the principle that every person carries an unrealised purpose, we walk together toward the light. Our doors are open to all — but our fellowship is for those who are truly ready.',
  pastorName: 'Pastor Elias Wren',
  pastorTitle: 'Founding Pastor',
  pastorTagline: 'A faith that is truly lived.',
  pastorImage: '/images/pastor.png',
  pastorAlt: 'Portrait of Pastor Elias Wren, founding pastor of The Meridian Fellowship',
  teamHeading: 'Our ministry team',
  team: [
    {
      name: 'Deacon Earl Whitlock',
      role: 'Pastoral Care',
      from: 'Macon, Georgia',
      image: '/images/team-whitlock.png',
      alt: 'Portrait of Deacon Earl Whitlock',
      revealedRole: 'Keeper of Records',
    },
    {
      name: 'Brother Dmitri Volkov',
      role: 'Worship & Music',
      from: 'Ivanovo, Russia',
      image: '/images/team-volkov.png',
      alt: 'Portrait of Brother Dmitri Volkov',
      revealedRole: 'Choirmaster of the Vigil',
    },
    {
      name: 'Deacon Oluwatosin Akintola',
      role: 'Outreach & Missions',
      from: 'Lagos, Nigeria',
      image: '/images/team-akintola.png',
      alt: 'Portrait of Deacon Oluwatosin Akintola',
      revealedRole: 'The Hand of the Shepherd',
    },
    {
      name: 'Brother Park Ji-hoon',
      role: 'Youth & Young Adults',
      from: 'Busan, South Korea',
      image: '/images/team-park-jihoon.png',
      alt: 'Portrait of Brother Park Ji-hoon',
      revealedRole: 'Keeper of the Way In',
    },
    {
      name: 'Brother Park Ji-hyun',
      role: 'Youth & Young Adults',
      from: 'Busan, South Korea',
      image: '/images/team-park-jihyun.png',
      alt: 'Portrait of Brother Park Ji-hyun',
      revealedRole: 'Keeper of the Way Out',
    },
    {
      name: 'Sister Lucia Benedetti',
      role: 'Hospitality & Welcome',
      from: 'Florence, Italy',
      image: '/images/team-benedetti.png',
      alt: 'Portrait of Sister Lucia Benedetti',
      revealedRole: 'Intake',
    },
  ],
};
