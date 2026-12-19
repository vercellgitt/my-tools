import { calculatorDeducerePersonalaFaqs } from "@/components/localized-tools/ro/calculator-deducere-personala/faq";

export const calculatorDeducerePersonala = {
  slug: "calculator-deducere-personala",
  translationKey: "calculator-deducere-personala",
  title: "Calculator Deducere Personală 2026 – Impozit Salariu",
  description: "Calculator deducere personala în RON. Estimează deducerea de bază, suplimentară, baza impozabilă și economia la impozit.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculator Deducere Personală 2026 – Economie Impozit",
    metaDescription: "Calculator deducere personala în RON. Estimează deducerea de bază, suplimentară, baza impozabilă și economia la impozit.",
    keywords: [
      "calculator deducere personala"
    ],
    h1Title: "Calculator Deducere Personală – Economie la Impozit",
    faqs: calculatorDeducerePersonalaFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calculator-deducere-personala"),
};
