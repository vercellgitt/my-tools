import { nlBrutoNettoCalculatorFaqs } from "@/components/localized-tools/nl/bruto-netto-calculator/faq";

export const nlBrutoNettoCalculator = {
  slug: "bruto-netto-calculator",
  translationKey: "bruto-netto-calculator",
  title: "Bruto Netto Calculator",
  description: "Bereken direct en automatisch je bruto naar netto salaris voor Nederland en België met onze gratis bruto netto calculator.",
  isFree: true,
  seoConfig: {
    metaTitle: "Bruto Netto Calculator – Snel Bruto naar Netto Loon",
    metaDescription: "Bereken direct je nettoloon met onze gratis bruto netto calculator voor Nederland en België. Inclusief vakantiegeld, pensioen en uurloon.",
    keywords: [
      "bruto netto calculator",
      "bruto naar netto calculator",
      "bruto netto berekenen",
      "loon berekenen bruto netto",
      "omrekenen bruto naar netto",
      "salaris calculator",
      "looncalculator",
      "4000 bruto naar netto",
      "2400 bruto naar netto",
      "bruto netto uurloon berekening",
    ],
    h1Title: "Bruto Netto Calculator – Direct Bruto naar Netto Loon Berekenen",
    faqs: nlBrutoNettoCalculatorFaqs,
  },
  load: () => import("@/components/localized-tools/nl/bruto-netto-calculator"),
};
