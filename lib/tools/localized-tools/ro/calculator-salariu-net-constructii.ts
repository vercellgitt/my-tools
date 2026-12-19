import { calculatorSalariuNetConstructiiFaqs } from "@/components/localized-tools/ro/calculator-salariu-net-constructii/faq";

export const calculatorSalariuNetConstructii = {
  slug: "calculator-salariu-net-constructii",
  translationKey: "calculator-salariu-net-constructii",
  title: "Calculator Salariu Net Construcții 2026",
  description: "Calculator salariu net constructii în RON conform regulilor fiscale actualizate. Calculează ore suplimentare, sporuri și taxe.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculator Salariu Net Construcții 2026 – Reguli Actuale",
    metaDescription: "Calculator salariu net constructii în RON conform regulilor fiscale actualizate. Calculează ore suplimentare, sporuri și taxe.",
    keywords: [
      "calculator salariu net constructii",
      "calculator salariu constructii",
      "calcul salar net constructii",
      "calcul salar constructii",
      "calculator salarii constructii"
    ],
    h1Title: "Calculator Salariu Net Construcții – Simulare 2026",
    faqs: calculatorSalariuNetConstructiiFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calculator-salariu-net-constructii"),
};
