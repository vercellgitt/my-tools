import { calculatorSalariiSanatateFaqs } from "@/components/localized-tools/ro/calculator-salarii-sanatate/faq";

export const calculatorSalariiSanatate = {
  slug: "calculator-salarii-sanatate",
  translationKey: "calculator-salarii-sanatate",
  title: "Calculator Salarii Sănătate 2026 – Personal Medical",
  description: "Calculator salarii sanatate în RON pentru asistenți și personal auxiliar. Calculează sporurile de tură, ore suplimentare și netul.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculator Salarii Sanatate 2026 – Spor Risc & Net",
    metaDescription: "Calculator salarii sanatate în RON pentru asistenți și personal auxiliar. Calculează sporurile de tură, ore suplimentare și netul.",
    keywords: [
      "calculator salarii sanatate",
      "calculator salariu sanatate"
    ],
    h1Title: "Calculator Salarii Sănătate – Sporuri și Salariu Net",
    faqs: calculatorSalariiSanatateFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calculator-salarii-sanatate"),
};
