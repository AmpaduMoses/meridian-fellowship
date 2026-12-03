import { boundContent } from './signup';

export interface GatheringItem {
  name: string;
  day: string;
  time: string;
  membersOnly?: boolean;
  /** Shown under the row once the player is bound. `{firstName}` is filled in. */
  boundNote?: string;
}

export const gatherings: GatheringItem[] = [
  {
    name: "Sunday Worship",
    day: "Sunday",
    time: "10:00",
  },
  {
    name: "Wednesday Fellowship Supper",
    day: "Wednesday",
    time: "18:30",
  },
  {
    name: "Friday Midnight Vigil",
    day: "Friday",
    time: "00:00",
    membersOnly: true,
    boundNote: boundContent.vigilNote,
  },
];
