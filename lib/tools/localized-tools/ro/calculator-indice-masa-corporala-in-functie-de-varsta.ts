import { roCalculatorImcVarstaFaqs } from "@/components/localized-tools/ro/calculator-indice-masa-corporala-in-functie-de-varsta/faq";

export const roCalculatorImcVarsta = {
  slug: "calculator-indice-masa-corporala-in-functie-de-varsta",
  translationKey: "calculator-indice-masa-corporala-in-functie-de-varsta",
  title: "Calculator IMC în Funcție de Vârstă",
  description: "Calculează indicele de masă corporală în funcție de vârstă și sex, cu percentile estimative pentru copii și praguri pentru adulți.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculator IMC în Funcție de Vârstă – Copii și Adulți",
    metaDescription: "Calculează indicele de masă corporală în funcție de vârstă și sex. Percentile estimative CDC/OMS pentru copii și clasificare completă pentru adulți.",
    keywords: [
      "calculator indice masa corporala in functie de varsta",
      "calcul imc femei varsta",
    ],
    h1Title: "Calculator Indice Masă Corporală în Funcție de Vârstă și Sex",
    faqs: roCalculatorImcVarstaFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calculator-indice-masa-corporala-in-functie-de-varsta"),
};
