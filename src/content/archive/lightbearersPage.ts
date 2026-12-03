import { fileLabel } from './lore'

/** Copy for the Lightbearers page, File V (Requirement 20). */
export const lightbearersPageContent = {
  meta: {
    title: 'The Lightbearers',
    description:
      'File VI. Seven empty portrait frames, in ceremonial dress, each with a typewritten dossier.',
  },
  eyebrow: `${fileLabel('/antimeridian/lightbearers')} \u00B7 The portrait hall`,
  title: 'The Lightbearers',
  intro: 'In ceremonial dress.',
  subIntro: 'Seven frames. Every one of them wears the same gold signet ring.',
  loreButton: 'Lore',
  dossierHeader: 'File VI \u00B7 Dossier \u00B7 Not to leave the archive',
  investigatorNoteHeading: "Investigator's note",
  closeLabel: 'Close dossier',
  viewPhotoLabel: 'View full photo of',
  closePhotoLabel: 'Close photo',
} as const;
