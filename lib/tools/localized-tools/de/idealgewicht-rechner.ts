import { deIdealgewichtRechnerFaqs } from "@/components/localized-tools/de/idealgewicht-rechner/faq";

export const deIdealgewichtRechner = {
  slug: "idealgewicht-rechner",
  translationKey: "idealgewicht-rechner",
  title: 'Idealgewicht Rechner – Kostenlos, Schnell & Online',
  description: 'Idealgewicht Rechner kostenlos: idealgewicht berechnen, idealgewicht frau, idealgewicht mann und Richtwerte schnell online ermitteln.',
  isFree: true,
  seoConfig: {
    metaTitle: 'Idealgewicht Rechner – Kostenlos, Schnell & Online | Idealgewicht',
    metaDescription: 'Idealgewicht Rechner kostenlos: idealgewicht berechnen, idealgewicht frau, idealgewicht mann und Richtwerte schnell online ermitteln.',
    keywords: [
      'idealgewicht rechner',
      'idealgewicht frau',
      'idealgewicht mann',
      'optimalgewicht berechnen',
      'berechnung idealgewicht',
      'berechnung des idealgewichts',
      'idealgewicht frau tabelle',
      'frau idealgewicht',
      'ideal gewicht berechnen',
      'ideal gewicht frau',
      'ideal gewicht mann',
      'ideal gewicht rechner',
      'idealgewicht bei frauen',
      'idealgewicht bei frauen tabelle',
      'idealgewicht tabelle frau',
      'idealgewicht tabelle nach alter und größe',
      'rechner idealgewicht',
      'optimales gewicht nach alter frau'
    ],
    h1Title: 'Idealgewicht Rechner: Idealgewicht berechnen & Richtwerte prüfen',
    faqs: deIdealgewichtRechnerFaqs,
  },
  load: () => import("@/components/localized-tools/de/idealgewicht-rechner"),
};
