/**
 * Copy and image paths for the six light-side Glitches (Requirement 2.28).
 * The Glitch_Controller and the components it drives read everything from here.
 */

export interface GlitchImage {
  readonly src: string
  readonly alt: string
}

export interface GlitchContent {
  readonly congregationDark: GlitchImage
  readonly navFlash: string
  readonly livedWord: string
  readonly devilWord: string
  readonly agedFlicker: string
  readonly redEyes: GlitchImage
}

export const glitchContent: GlitchContent = {
  congregationDark: {
    src: '/images/congregation-dark.webp',
    alt: 'The congregation gathered in worship',
  },
  navFlash: 'ARCHIVE · SUBJECTS · INITIATION',
  livedWord: 'lived',
  devilWord: 'devil',
  agedFlicker: "Why hasn't he aged?",
  redEyes: {
    src: '/images/dark-elias.webp',
    alt: 'Pastor Elias Wren',
  },
}
