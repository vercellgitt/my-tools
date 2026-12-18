import { deNettoZuBruttoRechnerFaqs } from "@/components/localized-tools/de/netto-zu-brutto-rechner/faq";

export const deNettoZuBruttoRechner = {
  slug: "netto-zu-brutto-rechner",
  translationKey: "netto-zu-brutto-rechner",
  title: "Netto zu Brutto Rechner",
  description: "Mit dem Netto zu Brutto Rechner berechnen Sie genau, welches Bruttogehalt für Ihr Wunschnetto nötig ist. Inklusive Steuerklasse & Abgaben.",
  isFree: true,
  seoConfig: {
    metaTitle: "Netto zu Brutto Rechner 2026 – Brutto berechnen",
    metaDescription: "Mit dem Netto zu Brutto Rechner berechnen Sie genau, welches Bruttogehalt für Ihr Wunschnetto nötig ist. Inklusive Steuerklasse & Abgaben.",
    keywords: [
      "netto zu brutto rechner",
      "netto auf brutto rechner",
      "brutto vom netto berechnen",
      "netto brutto gehaltsrechner",
    ],
    h1Title: "Netto zu Brutto Rechner – Wunschnetto in Brutto umrechnen",
    faqs: deNettoZuBruttoRechnerFaqs,
  },
  load: () => import("@/components/localized-tools/de/netto-zu-brutto-rechner"),
};
