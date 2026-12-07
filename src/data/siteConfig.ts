/**
 * Central place for business details. Edit here, nothing else needs to change.
 * Values marked TODO are placeholders that must be confirmed by the business before launch.
 */
export const siteConfig = {
  brandName: 'DIVE IN MONTENEGRO',
  centerName: 'Budva Diving Center',
  officialWebsiteUrl: 'https://budvadiving.com',
  establishedYear: 1994,
  heroImage: '/images/hero/hero-1920.jpg',
  heroImageMobile: '/images/hero/hero-900.jpg',
  address: {
    street: 'Slovenska Obala (Beach Promenade), 85310 Budva, Montenegro', // TODO confirm exact address
    landmark: 'On the pedestrian beach, 3–4 min walk from Hotel Slovenska Plaža',
  },
  hours: {
    daily: '08:30 – 20:00',
    departures: 'Boat departures: 08:15 & 14:15',
  },
  contact: {
    phoneDisplay: '+382 69 000 000', // TODO real phone number
    phoneHref: 'tel:+38269000000', // TODO keep in sync with phoneDisplay
    whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '38269000000', // TODO real number
    email: 'info@budvadiving.com', // TODO confirm
    languages: 'English, German, French, Swedish, Russian, Montenegrin',
  },
  /** Link to the PDF the "Medical Questionnaire" button opens. TODO: replace with the center's own PDF. */
  medicalQuestionnaireUrl:
    'https://www.padi.com/sites/default/files/documents/2020-08/10346E_Diver_Medical_Form.pdf',
  parkingNotice:
    'We are on a pedestrian beach. The nearest paid parking is by Hotel Slovenska Plaža (about 3–4 min walk), from €2/hour. Not suitable for campers.',
  googleMapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2948.3308722240985!2d18.841315576598555!3d42.28212137120025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x134dd496e626e2a1%3A0x60dfc572a106b02!2sSlovenska%20Beach!5e0!3m2!1sen!2sme!4v1700000000000!5m2!1sen!2sme',
} as const;
