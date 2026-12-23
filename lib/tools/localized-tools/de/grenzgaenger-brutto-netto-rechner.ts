import { deGrenzgaengerRechnerFaqs } from "@/components/localized-tools/de/grenzgaenger-brutto-netto-rechner/faq";

export const deGrenzgaengerRechner = {
  slug: "grenzgaenger-brutto-netto-rechner",
  translationKey: "grenzgaenger-brutto-netto-rechner",
  title: "Grenzgänger Brutto Netto Rechner",
  description: "Kostenloser Grenzgänger Brutto Netto Rechner für Deutschland, Schweiz und Österreich mit Währungsumrechnung, Quellensteuer und Sozialabgaben.",
  isFree: true,
  seoConfig: {
    metaTitle: "Grenzgänger Brutto Netto Rechner – CH, AT & DE 2026",
    metaDescription: "Kostenloser Grenzgänger Brutto Netto Rechner für Deutschland, Schweiz und Österreich mit Währungsumrechnung, Quellensteuer und Sozialabgaben.",
    keywords: [
      "grenzgänger brutto netto rechner"
    ],
    h1Title: "Grenzgänger Brutto Netto Rechner – Schweiz, Österreich & DE",
    faqs: deGrenzgaengerRechnerFaqs,
  },
  load: () => import("@/components/localized-tools/de/grenzgaenger-brutto-netto-rechner"),
};
