/**
 * Copy for File IX, Membership. No JSX: the page renders each line's `red`
 * run (e.g. "not required.") in red. The only input is a made-up full name.
 */

export interface MembershipListLine {
  text: string;
  /** Optional trailing run shown in red. */
  red?: string;
}

export interface MembershipContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  nameLabel: string;
  submitLabel: string;
  helperText: string;
  listLines: readonly MembershipListLine[];
  cardOrg: string;
  cardLabel: string;
  cardNumber: string;
  cardReceivedBy: string;
}

export const membershipContent: MembershipContent = {
  metaTitle: 'Member No. 1204',
  metaDescription:
    "File IX. A membership card bearing the visitor's full name and the time recorded by their own device. Leaves: never.",
  eyebrow: 'File IX · Membership',
  title: 'Your Card',
  intro: 'Issued the moment you joined. It cannot be lost, lent or handed back.',
  nameLabel: 'Full name',
  submitLabel: 'Issue card',
  helperText: 'Use a made-up name. It is kept in this tab only.',
  listLines: [
    { text: 'Carry it to every Friday vigil.' },
    { text: 'It will be warm when you are expected.' },
    { text: 'Renewal: ', red: 'not required.' },
  ],
  cardOrg: 'The Antimeridian',
  cardLabel: 'Member',
  cardNumber: 'Member No. 1204',
  cardReceivedBy: 'Received by: L.B.',
};
