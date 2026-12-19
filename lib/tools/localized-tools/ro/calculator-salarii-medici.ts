import { calculatorSalariiMediciFaqs } from "@/components/localized-tools/ro/calculator-salarii-medici/faq";

export const calculatorSalariiMedici = {
  slug: "calculator-salarii-medici",
  translationKey: "calculator-salarii-medici",
  title: "Calculator Salarii Medici și Rezidenți 2026",
  description: "Calculator salarii medici și rezidenți în RON. Include sporuri de noapte, weekend, gărzi și calculul impozitului.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculator Salarii Medici 2026 – Gărzi, Sporuri & Net",
    metaDescription: "Calculator salarii medici și rezidenți în RON. Include sporuri de noapte, weekend, gărzi și calculul impozitului.",
    keywords: [
      "calculator salarii medici",
      "calculator salariu medici",
      "calculator salariu rezident",
      "calculator salariu medic rezident"
    ],
    h1Title: "Calculator Salarii Medici – Gărzi, Sporuri și Venit Net",
    faqs: calculatorSalariiMediciFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calculator-salarii-medici"),
};
