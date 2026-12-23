import { deAzubiGehaltRechnerFaqs } from "@/components/localized-tools/de/azubi-gehalt-rechner/faq";

export const deAzubiGehaltRechner = {
  slug: "azubi-gehalt-rechner",
  translationKey: "azubi-gehalt-rechner",
  title: "Azubi Gehaltsrechner",
  description: "Der Azubi Gehalt Rechner berechnet deine Netto-Ausbildungsvergütung für alle 1 bis 4 Lehrjahre inklusive Sozialabgaben und Sonderzahlungen.",
  isFree: true,
  seoConfig: {
    metaTitle: "Azubi Gehalt Rechner 2026 – Ausbildungsvergütung Netto",
    metaDescription: "Der Azubi Gehalt Rechner berechnet deine Netto-Ausbildungsvergütung für alle 1 bis 4 Lehrjahre inklusive Sozialabgaben und Sonderzahlungen.",
    keywords: [
      "azubi gehalt rechner",
      "ausbildungs netto rechner",
      "brutto netto rechner lehrling"
    ],
    h1Title: "Azubi Gehalt Rechner – Ausbildungsgehalt Netto berechnen",
    faqs: deAzubiGehaltRechnerFaqs,
  },
  load: () => import("@/components/localized-tools/de/azubi-gehalt-rechner"),
};
