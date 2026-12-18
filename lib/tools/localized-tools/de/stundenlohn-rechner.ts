import { deStundenlohnRechnerFaqs } from "@/components/localized-tools/de/stundenlohn-rechner/faq";

export const deStundenlohnRechner = {
  slug: "stundenlohn-rechner",
  translationKey: "stundenlohn-rechner",
  title: "Stundenlohn Rechner",
  description: "Präziser Stundenlohn Rechner für Brutto und Netto Stundenlohn. Rechnen Sie Monatsgehalt, Wochenstunden und Zuschläge automatisch um.",
  isFree: true,
  seoConfig: {
    metaTitle: "Stundenlohn Rechner 2026 – Brutto & Netto berechnen",
    metaDescription: "Präziser Stundenlohn Rechner für Brutto und Netto Stundenlohn. Rechnen Sie Monatsgehalt, Wochenstunden und Zuschläge automatisch um.",
    keywords: [
      "stundenlohn rechner",
      "stundenlohn berechnen",
      "brutto netto rechner stundenlohn",
      "stundenlohnrechner brutto netto",
    ],
    h1Title: "Stundenlohn Rechner – Brutto & Netto Stundenlohn berechnen",
    faqs: deStundenlohnRechnerFaqs,
  },
  load: () => import("@/components/localized-tools/de/stundenlohn-rechner"),
};
