import { deNormalgewichtRechnerFaqs } from "@/components/localized-tools/de/normalgewicht-rechner/faq";

export const deNormalgewichtRechner = {
  slug: "normalgewicht-rechner",
  translationKey: "normalgewicht-rechner",
  title: 'Normalgewicht Rechner – Kostenlos, Schnell & Online',
  description: 'Normalgewicht Rechner kostenlos: normalgewicht berechnen, normalgewicht frau und berechnung des normalgewichts einfach online prüfen.',
  isFree: true,
  seoConfig: {
    metaTitle: 'Normalgewicht Rechner – Kostenlos, Schnell & Online | Normalgewicht',
    metaDescription: 'Normalgewicht Rechner kostenlos: normalgewicht berechnen, normalgewicht frau und berechnung des normalgewichts einfach online prüfen.',
    keywords: [
      'normalgewicht berechnen',
      'normalgewicht frau',
      'berechnung des normalgewichts',
      'berechnung normalgewicht',
      'frau normalgewicht',
      'normalgewicht bei frauen',
      'normalgewicht für frauen',
      'bmi rechner mit alter und geschlecht',
      'bmi mit alter',
      'bmi rechner alter und geschlecht'
    ],
    h1Title: 'Normalgewicht Rechner: Normalgewicht berechnen & Bereich prüfen',
    faqs: deNormalgewichtRechnerFaqs,
  },
  load: () => import("@/components/localized-tools/de/normalgewicht-rechner"),
};
