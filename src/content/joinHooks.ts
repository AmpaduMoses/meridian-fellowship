/** Light-side hooks that pull visitors toward joining (Requirement 12.22). */

export interface JoinHooksContent {
  readonly stickyNote: string
  readonly stickyNoteFollowUp: string
  readonly heroCtaMain: string
  readonly heroCtaSub: string
  readonly rollNote: string
  readonly footerLeavingSoon: string
  footerWeKnewYoudStay(firstName: string): string
}

export const joinHooksContent: JoinHooksContent = {
  stickyNote: "Don't join. Whatever they tell you. — M.",
  stickyNoteFollowUp: 'Sister Martha has been with us since 1958. She worries.',
  heroCtaMain: 'Find where you belong',
  heroCtaSub: '2-minute welcome',
  rollNote: 'Someone just joined.',
  footerLeavingSoon: 'Leaving so soon? 114,203 people stayed.',
  footerWeKnewYoudStay: (firstName: string): string => `We knew you'd stay, ${firstName}.`,
}

/** Members_Banner roll timings (Requirement 12.10-12.12). */
export const MEMBER_ROLL = {
  startCount: 114202,
  endCount: 114203,
  inViewDelayMs: 12000,
  noteVisibleMs: 4000,
} as const
