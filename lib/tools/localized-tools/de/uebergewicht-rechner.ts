import { deUebergewichtRechnerFaqs } from "@/components/localized-tools/de/uebergewicht-rechner/faq";

export const deUebergewichtRechner = {
  slug: "uebergewicht-rechner",
  translationKey: "uebergewicht-rechner",
  title: 'Übergewicht Rechner – Kostenlos, Schnell & Online',
  description: 'Übergewicht Rechner kostenlos: übergewicht rechner, frau übergewichtig und übergewicht bei frauen sachlich und schnell online prüfen.',
  isFree: true,
  seoConfig: {
    metaTitle: 'Übergewicht Rechner – Kostenlos, Schnell & Online | Übergewicht',
    metaDescription: 'Übergewicht Rechner kostenlos: übergewicht rechner, frau übergewichtig und übergewicht bei frauen sachlich und schnell online prüfen.',
    keywords: [
      'übergewicht rechner',
      'frau übergewichtig',
      'rechner übergewicht',
      'übergewicht bei frauen',
      'bmi wert berechnen',
      'bmi rechner kostenlos'
    ],
    h1Title: 'Übergewicht Rechner: Übergewicht prüfen & Richtwerte verstehen',
    faqs: deUebergewichtRechnerFaqs,
  },
  load: () => import("@/components/localized-tools/de/uebergewicht-rechner"),
};
