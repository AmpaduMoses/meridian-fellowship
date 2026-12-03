export interface ContactColumn {
  id: 'email' | 'call' | 'find' | 'giving' | 'sermons' | 'live';
  title: string;
  line: string;
  action?: 'giving' | 'sermons' | 'live';
  /** Button label for columns that open a modal. */
  buttonLabel?: string;
}

export const CONTACT_COLUMNS: readonly ContactColumn[] = [
  { id: 'email', title: 'Email', line: 'office@meridianfellowship.church' },
  { id: 'call', title: 'Call Us', line: '(413) 555-0606' },
  { id: 'find', title: 'Find Us', line: 'Church Street, Ashford Cross, Massachusetts' },
  { id: 'giving', title: 'Giving', line: 'Support our work', action: 'giving', buttonLabel: 'Give online' },
  { id: 'sermons', title: 'Sermons', line: 'Recent messages', action: 'sermons', buttonLabel: 'Listen' },
  { id: 'live', title: 'Watch Live', line: 'Next stream: Sunday 10:00', action: 'live' },
];

export const GIVING_AMOUNTS: readonly string[] = ['$10', '$25', '$50', '$100', 'Everything'];

export const givingContent = {
  title: 'Giving',
  text: 'Give as the Lord has prospered you.',
  thankYou: "Thank you. We'll be in touch.",
  closeLabel: 'Close',
} as const;

export interface SermonContent {
  title: string;
  date: string;
}

export const SERMONS: readonly SermonContent[] = [
  { title: 'Come As You Are', date: '5 January 2025' },
  { title: 'The Lost Sheep', date: '12 January 2025' },
  { title: 'Leaving Is a Kind of Dying', date: '19 January 2025' },
  { title: 'Your Family Will Understand One Day', date: '26 January 2025' },
  { title: 'A Seat Is Always Saved', date: '2 February 2025' },
];

export const sermonsContent = {
  title: 'Recent sermons',
  closeLabel: 'Close',
} as const;
