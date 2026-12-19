import { nlVakantiegeldCalculatorFaqs } from "@/components/localized-tools/nl/vakantiegeld-calculator/faq";

export const nlVakantiegeldCalculator = {
  slug: "vakantiegeld-calculator",
  translationKey: "vakantiegeld-calculator",
  title: "Vakantiegeld Calculator",
  description: "Bereken direct je bruto en netto vakantiegeld inclusief maandelijkse opbouw en belasting voor Nederland en België.",
  isFree: true,
  seoConfig: {
    metaTitle: "Vakantiegeld Calculator – Bruto en Netto Berekenen",
    metaDescription: "Bereken eenvoudig je bruto en netto vakantiegeld met onze gratis vakantiegeld calculator. Inclusief belastingtarief en maandelijkse opbouw.",
    keywords: ["vakantiegeld calculator", "vakantiegeld berekenen", "netto vakantiegeld"],
    h1Title: "Vakantiegeld Calculator – Bruto & Netto Vakantiegeld Berekenen",
    faqs: nlVakantiegeldCalculatorFaqs,
  },
  load: () => import("@/components/localized-tools/nl/vakantiegeld-calculator"),
};
