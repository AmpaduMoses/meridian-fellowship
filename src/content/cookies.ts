export const cookiesContent = {
  text: 'We use cookies to remember you. Forever.',
  acceptLabel: 'Accept',
  /** Closing it only hides the notice for this visit; it does not count as accepting. */
  closeLabel: 'Close cookie notice',
  regionLabel: 'Cookie notice',
  storageKey: 'meridian.cookies',
  acceptedValue: 'accepted',
  /** Set by the close button: hidden for this visit, not accepted. */
  dismissedKey: 'meridian.cookiesDismissed',
} as const;
