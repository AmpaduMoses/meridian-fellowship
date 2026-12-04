/** Light-side hook: the members banner ticks up by one while a visitor watches (Requirement 12.22). */

export interface JoinHooksContent {
  readonly rollNote: string
}

export const joinHooksContent: JoinHooksContent = {
  rollNote: 'Someone just joined.',
}

/** Members_Banner roll timings (Requirement 12.10-12.12). */
export const MEMBER_ROLL = {
  startCount: 114202,
  endCount: 114203,
  inViewDelayMs: 12000,
  noteVisibleMs: 4000,
} as const
