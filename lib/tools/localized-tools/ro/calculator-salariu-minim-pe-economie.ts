import { calculatorSalariuMinimPeEconomieFaqs } from "@/components/localized-tools/ro/calculator-salariu-minim-pe-economie/faq";

export const calculatorSalariuMinimPeEconomie = {
  slug: "calculator-salariu-minim-pe-economie",
  translationKey: "calculator-salariu-minim-pe-economie",
  title: "Calculator Salariu Minim pe Economie 2026",
  description: "Calculator salariu minim pe economie în RON. Verifică salariul minim brut, net, tarif orar și costul total al angajatorului.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculator Salariu Minim pe Economie 2026 – Brut & Net",
    metaDescription: "Calculator salariu minim pe economie în RON. Verifică salariul minim brut, net, tarif orar și costul total al angajatorului.",
    keywords: [
      "calculator salariu minim pe economie",
      "calcul salar minim",
      "calcul salariu minim",
      "salariu minim pe economie calculator"
    ],
    h1Title: "Calculator Salariu Minim pe Economie – Brut, Net și Orar",
    faqs: calculatorSalariuMinimPeEconomieFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calculator-salariu-minim-pe-economie"),
};
