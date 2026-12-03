/**
 * Copy for the Shepherds page, File V (Requirement 19). Strings are taken
 * character for character from the reference shepherds.tsx. The SHEPHERDS
 * data itself lives in lore.ts. The John 10:11 scripture lives in verses.ts.
 */
import { fileLabel } from './lore'

export const shepherdsContent = {
  meta: {
    title: 'The Shepherds',
    description:
      'File V. Five empty portrait frames for the five pastors of the church in Ashford Cross, 1906 to the present.',
  },
  eyebrow: `${fileLabel('/antimeridian/shepherds')} \u00B7 The portrait hall`,
  title: 'The Shepherds',
  intro: 'Five pastors have led the church since 6 June 1906. Their portraits hang in a row.',
  portraitCaption: 'Five names. One man. Look at the eyes, and the ring.',
  hiddenLine: 'One shepherd. Many names.',
  shardAriaLabel: 'Portrait detail',
  frameLabelPrefix: 'Empty portrait frame: ',
} as const;

/** Accessible label for one empty portrait frame. */
export function shepherdFrameLabel(name: string): string {
  return `${shepherdsContent.frameLabelPrefix}${name}`;
}

export type ShepherdsContent = typeof shepherdsContent;
