/**
 * Copy for the Church_Grounds map (Requirement 29). Strings are taken
 * character for character from the reference ChurchGrounds.tsx.
 */

export const groundsContent = {
  caption: 'Old survey · Folded',
  title: 'The church grounds',
  ariaLabel:
    'An old map of the church grounds. The Calloway farm is drawn faintly under the church foundation. Beside the church is a herb garden labelled Hospitality, planted with foxglove, hemlock and oleander.',
  labels: {
    farm: 'Calloway farm',
    church: 'Church',
    garden: '\u201CHospitality\u201D',
    plots: ['foxglove', 'hemlock', 'oleander'],
    gardenCaption: 'herb garden',
    compass: 'N',
  },
  paragraph:
    'The Calloway farm is drawn faintly, under the church foundation. The herb garden is labelled \u201CHospitality\u201D: foxglove, hemlock and oleander.',
} as const;

export type GroundsContent = typeof groundsContent;
