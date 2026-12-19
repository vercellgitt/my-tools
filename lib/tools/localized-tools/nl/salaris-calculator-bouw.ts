import { nlSalarisCalculatorBouwFaqs } from "@/components/localized-tools/nl/salaris-calculator-bouw/faq";

export const nlSalarisCalculatorBouw = {
  slug: "salaris-calculator-bouw",
  translationKey: "salaris-calculator-bouw",
  title: "Salaris Calculator Bouw",
  description: "Bereken direct je bruto en netto bouwsalaris inclusief PC 124 loonschaal, overuren, reiskosten en maaltijdcheques.",
  isFree: true,
  seoConfig: {
    metaTitle: "Salaris Calculator Bouw – Bouwloon & PC 124 Berekenen",
    metaDescription: "Bereken eenvoudig je bouwsalaris met onze gratis salaris calculator bouw. Inclusief PC 124 vergelijking, overuren en vergoedingen.",
    keywords: ["salaris calculator bouw", "calculator bouw salaris"],
    h1Title: "Salaris Calculator Bouw – Bouwloon, PC 124 & Overuren Berekenen",
    faqs: nlSalarisCalculatorBouwFaqs,
  },
  load: () => import("@/components/localized-tools/nl/salaris-calculator-bouw"),
};
