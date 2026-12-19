import { calculatorSalariuAvansatCuSporuriFaqs } from "@/components/localized-tools/ro/calculator-salariu-avansat-cu-sporuri/faq";

export const calculatorSalariuAvansatCuSporuri = {
  slug: "calculator-salariu-avansat-cu-sporuri",
  translationKey: "calculator-salariu-avansat-cu-sporuri",
  title: "Calculator Salariu Avansat cu Sporuri și Bonusuri 2026",
  description: "Calculator salariu avansat cu sporuri în RON. Include bonusuri de performanță, vechime, noapte, risc, tichete și cost total.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculator Salariu Avansat cu Sporuri – Detaliere RON",
    metaDescription: "Calculator salariu avansat cu sporuri în RON. Include bonusuri de performanță, vechime, noapte, risc, tichete și cost total.",
    keywords: [
      "calculator salariu avansat cu sporuri",
      "calcul salarii avansat",
      "calculator salariu avansat"
    ],
    h1Title: "Calculator Salariu Avansat cu Sporuri – Simulare Completă",
    faqs: calculatorSalariuAvansatCuSporuriFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calculator-salariu-avansat-cu-sporuri"),
};
