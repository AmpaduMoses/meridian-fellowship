/** The Lamplighters and the rank table, from docs/lore-files.md ("The order of the Fellowship"). */

export interface RankRow {
  rank: string;
  who: string;
  does: string;
  mark: string;
}

export interface LamplighterEntry {
  heading: string;
  text: string;
}

export const lamplightersContent = {
  heading: 'Beneath the seven: The Lamplighters',
  intro: 'The seven do not run the church alone. Beneath them are dozens of helpers.',
  tableTitle: 'The order of the Fellowship',
  tableCaption: 'Order of the Fellowship: rank, who, what they do, mark',
  columns: { rank: 'Rank', who: 'Who', does: 'What they do', mark: 'Mark' },
  ringCount: 40,
  loreButton: 'Lore',
  loreSrName: 'The Lamplighters',
  dossierTitle: 'The Lamplighters',
  dossierSubtitle: 'Trusted helpers, about forty at any time',
  rows: [
    {
      rank: 'The Shepherd',
      who: 'Elias, alone',
      does: 'Rules everything',
      mark: 'The gold signet ring and the mantle',
    },
    {
      rank: 'The Lightbearers',
      who: 'The seven',
      does: 'Each runs one part of the trap',
      mark: 'The gold signet ring',
    },
    {
      rank: 'The Lamplighters',
      who: 'Trusted helpers, about forty at any time',
      does: 'Ushers, greeters, van drivers, kitchen and tea servers, choir members, youth night helpers, the people who \u201Cjust happen\u201D to befriend a newcomer. Each answers to one Lightbearer',
      mark: 'A plain iron ring, worn on the same finger',
    },
    {
      rank: 'Members',
      who: 'The roll: 114,204 since 1906',
      does: 'Attend, give, obey. Most believe they\u2019re in an ordinary church',
      mark: 'The membership card',
    },
    {
      rank: 'Visitors',
      who: 'Everyone else',
      does: 'Watched, invited, counted',
      mark: 'None yet',
    },
  ] satisfies readonly RankRow[],
  entries: [
    {
      heading: 'How it connects',
      text: 'The \u201Cgirl from my class\u201D who invited Ruth to church in 1983 was a Lamplighter. So are the friendly faces at Lucia\u2019s welcome table, the drivers who help Tosin with \u201Cvisits\u201D, and the helpers at the twins\u2019 youth nights.',
    },
    {
      heading: 'What they know',
      text: 'Some Lamplighters don\u2019t know the whole truth. They think they\u2019re simply serving. The ones who find out either rise towards the Lightbearers, or are handed to Tosin.',
    },
    {
      heading: 'The gold ring',
      text: 'No Lamplighter has ever been given the gold ring. Lucia is the only person in living memory to rise from outsider to Lightbearer.',
    },
  ] satisfies readonly LamplighterEntry[],
} as const;
