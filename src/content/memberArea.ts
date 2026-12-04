/** What a signed-up member sees in place of "Become a member". */
export const memberAreaContent = {
  /** The members' area is the archive's front room (The Window). */
  path: '/antimeridian',
  navLabel: "Members' area",
  /** Used when a stored name is missing. */
  fallbackName: 'friend',
  heroWelcome: (firstName: string): string => `Welcome back, ${firstName}`,
  heroWelcomeBound: (firstName: string): string => `Welcome home, ${firstName}`,
  heroSub: "Members' area",
  heroSubBound: 'Your seat is saved',
  joinEyebrow: 'Membership',
  joinHeading: (firstName: string): string => `You're already one of us, ${firstName}.`,
  joinText: 'Your membership is in place. There is nothing more to fill in.',
  joinButton: "Go to the members' area",
  joinHome: 'Back to the church',
} as const
