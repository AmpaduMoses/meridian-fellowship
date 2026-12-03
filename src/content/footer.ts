export interface FooterContent {
  addressLines: string[];
  established: string;
  establishedAlt: string;
  serviceTimeSummary: string;
  disclaimer: string;
}

export const footerContent: FooterContent = {
  addressLines: ['Church Street, Ashford Cross, Massachusetts'],
  established: 'Est. 1906',
  establishedAlt: '06/06/06',
  serviceTimeSummary: 'Sundays 10:00 · Wednesdays 18:30 · Fridays 00:00 (members)',
  disclaimer:
    "The Meridian Fellowship is a fictional organisation created for creative purposes. No real church, person, or event is represented.",
};
