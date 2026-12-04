import { glitchContent } from '../../content/glitch'

/** Swaps the word "lived" for "devil" while the lived-devil glitch is live. */
export function glitchTagline(tagline: string, live: boolean): string {
  return live ? tagline.replace(glitchContent.livedWord, glitchContent.devilWord) : tagline
}
