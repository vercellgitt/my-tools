import { deZeitrechnerFaqs } from "@/components/localized-tools/de/zeitrechner/faq";

export const deZeitrechner = {
  slug: "zeitrechner",
  translationKey: "zeitrechner",
  title: "Zeitrechner",
  description:
    "Mit dem Zeitrechner berechnest du Arbeitszeiten von bis, Stunden und Minuten sowie Pausen schnell, automatisch und kostenlos im Browser.",
  isFree: true,
  seoConfig: {
    metaTitle: "Zeitrechner – Arbeitszeit, Stunden & Pausen berechnen",
    metaDescription:
      "Kostenloser Zeitrechner für Arbeitszeit von bis, Stunden und Minuten sowie Pausen. Automatische Berechnung in Stunden, Minuten und Dezimalstunden.",
    keywords: [
      "zeitrechner",
      "zeit rechner",
      "zeitrechner stunden",
      "zeitrechner mit pausen",
      "zeitrechner von bis",
    ],
    h1Title: "Zeitrechner – Arbeitszeit von bis, Stunden und Pausen berechnen",
    faqs: deZeitrechnerFaqs,
  },
  load: () => import("@/components/localized-tools/de/zeitrechner"),
};