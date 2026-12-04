/** Fail_Note copy shown to a bound player on the Homepage (Requirement 15). */

export interface FailNoteContent {
  readonly heading: string
  lead(firstName: string): string
  readonly lookAroundHeading: string
  readonly items: {
    readonly testimonial: string
    readonly members: string
    readonly vigil: string
    readonly prayer: string
  }
  readonly primaryLabel: string
  readonly secondaryLabel: string
  readonly closeLabel: string
  readonly delayMs: number
  readonly highlightMs: number
}

export const failNoteContent: FailNoteContent = {
  heading: "You didn't get out.",
  lead: (firstName: string): string =>
    `${firstName}, Lucia's \u201Csecret way\u201D was the trap. You were kept.`,
  lookAroundHeading: 'Look around. Things have changed:',
  items: {
    testimonial: "You're in What Our Members Say now.",
    members: 'The member count has gone up by one. That one is you.',
    vigil: "Friday's Vigil has saved you a seat.",
    prayer: 'Your prayer has been answered.',
  },
  primaryLabel: 'What really happened \u2192',
  secondaryLabel: 'Try another door',
  closeLabel: 'Close',
  delayMs: 4000,
  highlightMs: 2000,
}
