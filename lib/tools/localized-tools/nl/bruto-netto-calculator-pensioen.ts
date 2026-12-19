import { nlBrutoNettoCalculatorPensioenFaqs } from "@/components/localized-tools/nl/bruto-netto-calculator-pensioen/faq";

export const nlBrutoNettoCalculatorPensioen = {
  slug: "bruto-netto-calculator-pensioen",
  translationKey: "bruto-netto-calculator-pensioen",
  title: "Bruto Netto Calculator Pensioen",
  description: "Bereken direct je netto maand- en jaarpensioen inclusief AOW, bedrijfspensioen en zorgbijdragen.",
  isFree: true,
  seoConfig: {
    metaTitle: "Bruto Netto Calculator Pensioen – Netto Pensioen",
    metaDescription: "Bereken je netto pensioen met onze gratis bruto netto calculator pensioen voor Nederland en België. Inclusief AOW en zorgpremies.",
    keywords: ["bruto netto calculator pensioen", "calculator bruto netto pensioen"],
    h1Title: "Bruto Netto Calculator Pensioen – Direct Netto Pensioen Berekenen",
    faqs: nlBrutoNettoCalculatorPensioenFaqs,
  },
  load: () => import("@/components/localized-tools/nl/bruto-netto-calculator-pensioen"),
};
