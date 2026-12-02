/**
 * Copy for File II, Writings (the initiation record). No JSX: components map
 * `ObservationSegment.emphasis` to the red or wavy-underline styling.
 */

export interface RecordField {
  label: string;
  /** Fixed value. Null means the page supplies it from the member store. */
  value: string | null;
  source?: 'name' | 'admitted';
  /** Typed text struck through and retyped as a correction. */
  struck?: string;
  /** Render the shared pending marker instead of a value. */
  pending?: boolean;
}

export type ObservationEmphasis = 'plain' | 'red' | 'wavy';

export interface ObservationSegment {
  text: string;
  emphasis: ObservationEmphasis;
}

export interface WritingsContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  formOrg: string;
  formOffice: string;
  stamp: string;
  receivedStamp: string;
  pendingText: string;
  thumbprintLabel: string;
  recordTitle: string;
  fields: readonly RecordField[];
  admittedPending: string;
  statusLabel: string;
  statusStruck: string;
  statusBound: string;
  portraitLabel: string;
  portraitCaption: string;
  observationsLabel: string;
  observations: readonly (readonly ObservationSegment[])[];
  recordedBy: string;
  witnessedBy: string;
  sealText: string;
  sealLabel: string;
  cardLink: string;
}

export const writingsContent: WritingsContent = {
  metaTitle: 'Subject Record 114204',
  metaDescription: 'File II. A typed initiation record from the archive of The Antimeridian.',
  eyebrow: 'File II · Writings',
  title: 'Initiation Record',
  formOrg: 'The Antimeridian',
  formOffice: 'Office of Records · Form 6-B',
  stamp: 'Not to leave the archive',
  receivedStamp: 'RECEIVED',
  pendingText: '[pending]',
  thumbprintLabel: 'Red wax thumbprint beside the signature',
  recordTitle: 'Subject Record 114204',
  fields: [
    { label: 'Subject no.', value: '114204' },
    { label: 'Name', value: null, source: 'name' },
    { label: 'Admitted', value: null, source: 'admitted' },
    { label: 'Sponsor', value: 'Pastor E. Wren' },
    { label: 'Referred by', value: 'A friend (Lamplighter, iron ring)' },
    { label: 'Came for', value: 'Until further notice', struck: 'One Sunday' },
    { label: 'Seat', value: 'Row 7, left aisle. Kept.' },
    { label: 'Next of kin', value: 'To be informed by letter' },
    { label: 'Blood type', value: null, pending: true },
    { label: 'Lives alone', value: null, pending: true },
    { label: 'Emergency contact', value: null, pending: true },
    { label: 'Would anyone notice', value: null, pending: true },
  ],
  admittedPending: 'recording…',
  statusLabel: 'Status',
  statusStruck: 'Visitor',
  statusBound: 'Bound',
  portraitLabel: 'Empty portrait frame',
  portraitCaption: 'Photographed without consent',
  observationsLabel: 'Observations',
  observations: [
    [
      {
        text: 'Subject arrived alone and stayed after the others had gone. Asked whether the doors were kept locked. Was told, truthfully, that they are not.',
        emphasis: 'plain',
      },
    ],
    [
      { text: 'Subject signed without reading the second page. ', emphasis: 'plain' },
      { text: 'They never read the second page.', emphasis: 'red' },
    ],
    [
      { text: 'Recommended for the Friday vigil. ', emphasis: 'plain' },
      { text: 'Subject believes this was their own idea.', emphasis: 'wavy' },
    ],
  ],
  recordedBy: 'Recorded by: E. Whitlock, Keeper of Records',
  witnessedBy: 'Witnessed by the Lightbearers.',
  sealText: 'BOUND',
  sealLabel: 'Brass seal, stamped upside down',
  cardLink: 'Collect your card →',
};
