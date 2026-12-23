import { deBruttoNettoArbeitgeberFaqs } from "@/components/localized-tools/de/brutto-netto-rechner-arbeitgeber/faq";

export const deBruttoNettoArbeitgeber = {
  slug: "brutto-netto-rechner-arbeitgeber",
  translationKey: "brutto-netto-rechner-arbeitgeber",
  title: "Arbeitgeber Brutto Netto Rechner",
  description: "Der Brutto Netto Rechner Arbeitgeber berechnet sofort Arbeitgeberbrutto, Lohnnebenkosten, U1/U2/U3 Umlagen sowie die gesamten Personalkosten.",
  isFree: true,
  seoConfig: {
    metaTitle: "Brutto Netto Rechner Arbeitgeber – Personalkosten 2026",
    metaDescription: "Der Brutto Netto Rechner Arbeitgeber berechnet sofort Arbeitgeberbrutto, Lohnnebenkosten, U1/U2/U3 Umlagen sowie die gesamten Personalkosten.",
    keywords: [
      "brutto netto rechner arbeitgeber",
      "lohnrechner für arbeitgeber",
      "arbeitgeber gehaltsrechner",
      "arbeitgeber brutto netto rechner"
    ],
    h1Title: "Brutto Netto Rechner Arbeitgeber – Personalkosten berechnen",
    faqs: deBruttoNettoArbeitgeberFaqs,
  },
  load: () => import("@/components/localized-tools/de/brutto-netto-rechner-arbeitgeber"),
};
