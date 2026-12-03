export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqHeading = 'Questions newcomers ask';

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'services',
    question: 'What time are services?',
    answer:
      "Sunday Worship is at 10:00 and the Wednesday Fellowship Supper is at 18:30. Everyone is welcome. We'll save you a seat.",
  },
  {
    id: 'membership-needed',
    question: 'Do I need to be a member to come?',
    answer: 'Not on Sundays or Wednesdays. The Friday Midnight Vigil is for members only.',
  },
  {
    id: 'new-here',
    question: "I'm new to Ashford Cross and I don't know anyone. Is that all right?",
    answer:
      "That's exactly who we're here for. Students, newcomers, people far from home. Nobody at Meridian is ever alone.",
  },
  {
    id: 'dress-code',
    question: 'Is there a dress code?',
    answer: "Come as you are. For your baptism, we'll give you white.",
  },
  {
    id: 'pastor-age',
    question: 'How old is Pastor Elias?',
    answer: 'Age is a worldly concern. Pastor Elias belongs to Meridian, and Meridian is eternal.',
  },
  {
    id: 'midnight',
    question: 'Why does the Vigil start at midnight?',
    answer:
      'It always has. The Friday Midnight Vigil has met every week since 1906. Members say that after the Vigil, you are never alone again.',
  },
  {
    id: 'cancel',
    question: 'How do I cancel my membership?',
    answer:
      "Membership at Meridian is for life. If you're struggling, someone from our Outreach team will come and see you.",
  },
];
