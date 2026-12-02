/** Copy for the pentagram loader and the "processing your initiation" moment. */

/** Faint point labels, in order around the star. The last name sits at the bottom point. */
export const PENTAGRAM_LABELS = ['Marlowe', 'Hale', 'Crane', 'Thomas Wren', 'Elias Wren'] as const

export const PENTAGRAM_LOADER = {
  defaultLabel: 'Loading',
  processing: 'Processing your initiation…',
  /** How long the initiation moment lasts, in milliseconds. */
  processingMs: 2000,
} as const
