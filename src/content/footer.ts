export interface FooterContent {
  addressLines: string[];
  serviceTimeSummary: string;
  disclaimer: string;
}

export const footerContent: FooterContent = {
  addressLines: ['14 Meridian Lane', 'Ashford Cross, AC1 4PM'],
  serviceTimeSummary: 'Sundays 10:00 · Wednesdays 18:30 · Fridays 00:00 (members)',
  disclaimer:
    "The Meridian Fellowship is a fictional organisation created for creative purposes. No real church, person, or event is represented.",
};
