/**
 * Copy for the Kept page, the binding ending (Requirement 23). Strings are
 * taken character for character from the reference kept.tsx. The member's
 * name and the JoinedLine are supplied by the Member store at render time.
 */

export interface KeptContent {
  readonly meta: {
    readonly title: string;
    readonly description: string;
  };
  readonly organisation: string;
  readonly title: string;
  readonly awardedTo: string;
  readonly memberNumber: string;
  /** Text before the highlighted closing phrase. */
  readonly thanks: string;
  /** Rendered in red after `thanks`. */
  readonly bound: string;
  readonly receivedBy: string;
  readonly sealText: string;
  readonly returnLabel: string;
}

export const keptContent: KeptContent = {
  meta: {
    title: 'Kept',
    description: 'A certificate of membership. Thank you for completing the rite. You are bound.',
  },
  organisation: 'The Antimeridian',
  title: 'Certificate of Membership',
  awardedTo: 'Awarded to',
  memberNumber: 'Member No. 114204',
  thanks: 'Thank you for completing the rite.',
  bound: 'You are bound.',
  receivedBy: 'Received by: L.B.',
  sealText: 'BOUND',
  returnLabel: 'Return to the church',
};
