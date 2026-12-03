export interface VisitField {
  id: 'address' | 'household' | 'bestTime' | 'family';
  label: string;
  /** Made-up example, so nobody feels they should type their real details. */
  placeholder: string;
}

export interface HomeVisitsContent {
  headline: string;
  text: string;
  buttonLabel: string;
  dialogTitle: string;
  closeLabel: string;
  submitLabel: string;
  fields: readonly VisitField[];
  confirmation: string;
  /** Out-of-story note: this is fiction, so no real details. */
  fictionNote: string;
}

export const homeVisitsContent: HomeVisitsContent = {
  headline: 'Nobody at Meridian is ever alone.',
  text: "Our Pastoral Care team visits members at home, in hospital and after a loss. Volunteers bring soup when you're ill, drive you to appointments, and sit with you on hard days.",
  buttonLabel: 'Request a visit',
  dialogTitle: 'Request a visit',
  closeLabel: 'Close',
  submitLabel: 'Send request',
  fields: [
    { id: 'address', label: 'Your address', placeholder: 'e.g. 12 Elm Street (made up)' },
    { id: 'household', label: 'Who lives with you', placeholder: 'e.g. just me and a cat' },
    { id: 'bestTime', label: 'The best time to visit', placeholder: 'e.g. weekday evenings' },
    { id: 'family', label: 'Do you have family nearby who check on you?', placeholder: 'e.g. not really' },
  ],
  fictionNote:
    "This site is a work of fiction. Please don't enter your real address or personal details. Make something up. Nothing you type here is saved or sent anywhere.",
  confirmation: "Thank you. Someone from Pastoral Care will be in touch. You won't be on your own for long.",
};
