import { deSchweizerBruttoNettoRechnerFaqs } from "@/components/localized-tools/de/schweizer-brutto-netto-rechner/faq";

export const deSchweizerBruttoNettoRechner = {
  slug: "schweizer-brutto-netto-rechner",
  translationKey: "schweizer-brutto-netto-rechner",
  title: "Schweizer Brutto Netto Rechner",
  description: "Schweizer Brutto Netto Rechner mit AHV, IV, EO, ALV, BVG/Pensionskasse, NBU, Quellensteuer und 13. Monatslohn für alle Kantone.",
  isFree: true,
  seoConfig: {
    metaTitle: "Schweizer Brutto Netto Rechner – CHF Lohnrechner",
    metaDescription: "Schweizer Brutto Netto Rechner mit AHV, IV, EO, ALV, BVG/Pensionskasse, NBU, Quellensteuer und 13. Monatslohn für alle Kantone.",
    keywords: [
      "schweizer brutto netto rechner",
      "lohnrechner schweiz",
      "brutto netto schweiz",
      "quellensteuer rechner",
    ],
    h1Title: "Schweizer Brutto Netto Rechner – Nettolohn in der Schweiz",
    faqs: deSchweizerBruttoNettoRechnerFaqs,
  },
  load: () => import("@/components/localized-tools/de/schweizer-brutto-netto-rechner"),
};
