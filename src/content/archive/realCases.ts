/**
 * "This isn't only a story": real, sourced cases shown on the Daylight page
 * (both endings). Kept short on purpose. Wording follows each source:
 * convicted where a court has ruled, "charged"/"allege" where it has not.
 * No graphic detail. Sources checked December 2026.
 */

export interface RealCase {
  readonly id: string;
  /** Place and year. */
  readonly where: string;
  /** Which warning sign it shows (matches the five signs above it). */
  readonly sign: string;
  /** One or two plain sentences. */
  readonly text: string;
  readonly sourceLabel: string;
  readonly sourceUrl: string;
}

export const REAL_CASES_HEADING = "This isn't only a story";
export const REAL_CASES_INTRO =
  'Every trick Meridian used on you has been used on real people. A few recent cases:';

export const REAL_CASES: readonly RealCase[] = [
  {
    id: 'ghana-cote-divoire',
    where: 'Ghana & Côte d’Ivoire, 2025',
    sign: 'Too much love, too fast',
    text: 'Young people from Ghana, Togo, Benin and Burkina Faso were promised jobs in Canada, then held in Abidjan and made to recruit the next victims. A father’s alarm led to 33 being rescued.',
    sourceLabel: 'INTERPOL',
    sourceUrl:
      'https://www.interpol.int/News-and-Events/News/2025/Human-trafficking-fueled-fraud-ring-dismantled-in-joint-Cote-d-Ivoire-Ghana-operation',
  },
  {
    id: 'hustle-kingdoms',
    where: 'Nigeria, 2026',
    sign: 'Leaving becomes frightening',
    text: 'In “hustle kingdom” cybercrime schools, researchers found spiritual oaths used to stop young men leaving or speaking out. No locks were needed; fear did the work.',
    sourceLabel: 'University of Surrey research',
    sourceUrl:
      'https://openresearch.surrey.ac.uk/esploro/outputs/journalArticle/Degrees-of-entrapment-in-Hustle-Kingdoms/991127094402346',
  },
  {
    id: 'shakahola',
    where: 'Kenya, 2026',
    sign: 'One leader who can’t be questioned',
    text: 'A preacher who cut his followers off from schools and hospitals was convicted with about 30 others over the deaths of 190 children and one adult in the Shakahola Forest.',
    sourceLabel: 'Reuters via TimesLIVE',
    sourceUrl: 'https://www.timeslive.co.za/news/africa/2026-10-19-kenyan-cult-leader-convicted-in-deaths-of-190-children/',
  },
  {
    id: 'new-jersey',
    where: 'United States, 2026',
    sign: 'Slowly cutting you off',
    text: 'A self-proclaimed prophet and his wife are charged with recruiting people facing money and family troubles, then controlling their sleep, food and contact with outsiders. These are allegations; the case is in court.',
    sourceLabel: 'US Department of Justice',
    sourceUrl:
      'https://www.justice.gov/opa/pr/superseding-indictment-returned-new-jersey-pastor-and-self-proclaimed-prophet-who-compelled',
  },
  {
    id: 'shincheonji',
    where: 'Australia, 2026',
    sign: 'Secrets',
    text: 'After reporting on recruits being invited to ordinary-looking Bible studies without being told who was running them, Australia’s charity regulator opened an investigation into a church’s Melbourne branch.',
    sourceLabel: 'ACNC (Australian charity regulator)',
    sourceUrl: 'https://www.acnc.gov.au/media/newsletters/2026-02-05-charitable-purpose',
  },
  {
    id: 'online-networks',
    where: 'Worldwide, 2025',
    sign: 'Too much love, too fast',
    text: 'The FBI warns that violent online networks befriend young people on gaming and social apps, then use threats and blackmail to control them.',
    sourceLabel: 'FBI public warning',
    sourceUrl: 'https://ic3.gov/PSA/2025/PSA250306',
  },
];

/** A fair reminder: faith, ritual or symbols alone don't make a group dangerous. */
export const REAL_CASES_NOTE =
  'These are different kinds of harm: trafficking, fraud, abuse and extremism. Not every group that uses faith, ritual or symbols is dangerous. What they share is the method: friendship first, then isolation, then fear.';

export const HELP_HEADING = 'If this sounds familiar';
export const HELP_LINES: readonly { readonly text: string; readonly url?: string }[] = [
  { text: 'Talk to someone outside the group: a friend, family member, doctor or counsellor.' },
  {
    text: 'International Cultic Studies Association: help for people leaving high-control groups, and their families.',
    url: 'https://www.internationalculticstudies.org',
  },
  { text: 'Worried about a young person online? Keep the evidence and report it to the police or the FBI.', url: 'https://www.ic3.gov' },
  { text: 'In danger right now? Call your local emergency number.' },
];
