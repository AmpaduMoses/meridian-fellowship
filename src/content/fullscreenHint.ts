/** Copy for the "best experienced full screen" note on the homepage. */

export const fullscreenHintContent = {
  heading: 'Best experienced full screen.',
  button: 'Go full screen',
  /** Shown under the button, by computer. */
  keyHint: {
    mac: 'or press Control + ⌘ + F',
    other: 'or press F11',
  },
  /** The always-visible switch beside the sound button. */
  toggleEnter: 'Full screen',
  toggleExit: 'Exit full screen',
  closeLabel: 'Close',
  regionLabel: 'Full screen suggestion',
  storageKey: 'meridian.fullscreenHint',
  dismissedValue: 'closed',
  /** Wait a moment after the page loads before showing the note. */
  delayMs: 1500,
} as const
