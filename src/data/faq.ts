import type { FaqItem } from '@/types/faq';

export const faqItems: FaqItem[] = [
  {
    id: 'reservation',
    question: 'Do I need a reservation to dive with you?',
    paragraphs: [
      'Yes, a reservation is required. Even though we have a large capacity, we’re often unable to accept walk-ins during peak season. Please book in advance to guarantee your spot.',
    ],
    ctaType: 'book',
  },
  {
    id: 'languages',
    question: 'Which languages do you speak?',
    paragraphs: ['We speak English, German, French, Swedish, Russian, and Montenegrin.'],
  },
  {
    id: 'never-dived',
    question: 'I’ve never dived before, what are my options?',
    paragraphs: [
      'We offer beginner intro dives where strong swimming experience is not required. Our instructors will guide you 1-on-1. The minimum age for scuba experiences is 10 years old.',
    ],
  },
  {
    id: 'medical',
    question: 'Do I need a medical certificate?',
    paragraphs: [
      'In most cases, no. You will be asked to complete a medical questionnaire at the dive center. If you have medical concerns, please consult a doctor.',
    ],
    ctaType: 'medical-pdf',
  },
  {
    id: 'refresher',
    question: 'I haven’t dived in years, can I still dive?',
    paragraphs: [
      'Yes. For your safety, we recommend a PADI Refresher / ReActivate session if you haven’t dived in more than 1 to 2 years.',
    ],
  },
  {
    id: 'oreste-wreck',
    question: 'Can I request a specific dive site or the Oreste Wreck?',
    paragraphs: [
      'We choose sites daily based on sea conditions. For the Oreste Wreck, an Advanced Open Water license is required, and guests must complete at least one day of diving with us first as a check dive.',
    ],
  },
  {
    id: 'conditions',
    question: 'What are the water conditions like (Temp & Visibility)?',
    paragraphs: [
      'From May to November, visibility is usually 20–25 meters. Water temperature varies from 18°C to 26°C depending on the month.',
    ],
  },
  {
    id: 'what-to-bring',
    question: 'What should I bring and can non-divers join?',
    paragraphs: [
      'Bring swimwear and a towel. We provide all scuba gear. Non-divers are welcome to join the boat as passengers, go snorkeling, or try an intro dive!',
    ],
  },
  {
    id: 'weather',
    question: 'What happens in case of bad weather?',
    paragraphs: [
      'If we assess that the sea is not safe, we cancel the departure and offer alternative dates or refunds.',
    ],
  },
  {
    id: 'parking',
    question: 'Can I park close to the dive center?',
    paragraphs: [
      'We are on a pedestrian beach. The nearest paid parking is by Hotel Slovenska Plaža (about 3–4 min walk), from €2/hour. Not suitable for campers.',
    ],
  },
];
