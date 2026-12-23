import { deBruttoNettoStundenlohnFaqs } from "@/components/localized-tools/de/brutto-netto-stundenlohn-rechner/faq";

export const deBruttoNettoStundenlohn = {
  slug: "brutto-netto-stundenlohn-rechner",
  translationKey: "brutto-netto-stundenlohn-rechner",
  title: "Brutto Netto Stundenlohn Rechner",
  description: "Mit dem Brutto Netto Stundenlohn Rechner ermittelst du sofort deinen exakten Nettostundenlohn inklusive Steuerklasse, Bundesland und Sozialabgaben.",
  isFree: true,
  seoConfig: {
    metaTitle: "Brutto Netto Stundenlohn Rechner – Nettostundenlohn 2026",
    metaDescription: "Mit dem Brutto Netto Stundenlohn Rechner ermittelst du sofort deinen exakten Nettostundenlohn inklusive Steuerklasse, Bundesland und Sozialabgaben.",
    keywords: [
      "stundenlohn netto rechner",
      "brutto netto stundenlohn rechner",
      "brutto netto rechner stundenlohn",
      "lohn netto rechner",
      "brutto netto rechner mit stundenlohn",
      "netto von brutto rechnen",
      "netto brutto rechner stundenlohn",
      "stundenlohn brutto netto rechner",
      "brutto netto rechner bei stundenlohn",
      "brutto netto rechner für stundenlohn",
      "brutto rechner mit stundenlohn",
      "brutto stundenlohn netto rechner",
      "nettostundenlohn berechnen",
      "netto stundenlohn rechner",
      "stunden nettolohn rechner"
    ],
    h1Title: "Brutto Netto Stundenlohn Rechner – Netto-Stundenlohn berechnen",
    faqs: deBruttoNettoStundenlohnFaqs,
  },
  load: () => import("@/components/localized-tools/de/brutto-netto-stundenlohn-rechner"),
};
