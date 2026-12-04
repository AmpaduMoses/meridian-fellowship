/** Copy for the two-tab "We see both doors" feature (Requirement 10). */

export interface DoorChannelContent {
  readonly toastLine: (firstName: string) => string
  readonly otherRoomTitle: string
  readonly toastDurationMs: number
}

export const doorChannelContent: DoorChannelContent = {
  toastLine: (firstName: string): string =>
    `You opened another door, ${firstName}. We see both.`,
  otherRoomTitle: "He's in the other room.",
  toastDurationMs: 6000,
}

/** BroadcastChannel name. Messages carry only the side name. */
export const DOOR_CHANNEL_NAME = 'meridian'
