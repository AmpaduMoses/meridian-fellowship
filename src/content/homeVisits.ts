export interface VisitField {
  id: 'address' | 'household' | 'bestTime' | 'family';
  label: string;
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
}

export const homeVisitsContent: HomeVisitsContent = {
  headline: 'Nobody at Meridian is ever alone.',
  text: "Our Pastoral Care team visits members at home, in hospital and after a loss. Volunteers bring soup when you're ill, drive you to appointments, and sit with you on hard days.",
  buttonLabel: 'Request a visit',
  dialogTitle: 'Request a visit',
  closeLabel: 'Close',
  submitLabel: 'Send request',
  fields: [
    { id: 'address', label: 'Your address' },
    { id: 'household', label: 'Who lives with you' },
    { id: 'bestTime', label: 'The best time to visit' },
    { id: 'family', label: 'Do you have family nearby who check on you?' },
  ],
  confirmation: "Thank you. Someone from Pastoral Care will be in touch. You won't be on your own for long.",
};
