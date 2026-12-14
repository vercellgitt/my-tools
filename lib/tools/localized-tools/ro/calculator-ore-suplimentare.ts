import { roCalculatorOreSuplimentareFaqs } from "@/components/localized-tools/ro/calculator-ore-suplimentare/faq";

export const roCalculatorOreSuplimentare = {
  slug: "calculator-ore-suplimentare",
  translationKey: "overtime-calculator",
  title: "Calculator Ore Suplimentare",
  description: "Calculează valoarea financiară a orelor suplimentare lucrate în timpul săptămânii sau în weekend, aplicând procentele de spor conform Codului Muncii.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculator Ore Suplimentare Online – Calcul Spor și Plată Extra",
    metaDescription: "Folosește acest calculator ore suplimentare pentru a afla exact cât câștigi pentru orele lucrate peste program, conform sporurilor legale din România.",
    keywords: [
      "calculator ore suplimentare",
      "calcul ore suplimentare",
      "plata ore suplimentare",
      "spor ore suplimentare",
      "calculator munca suplimentara"
],
    h1Title: "Calculator Ore Suplimentare – Calculează Plata și Sporul pentru Orele Extra",
    faqs: roCalculatorOreSuplimentareFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calculator-ore-suplimentare"),
};
