import { calculatorSalariuNetItFaqs } from "@/components/localized-tools/ro/calculator-salariu-net-it/faq";

export const calculatorSalariuNetIt = {
  slug: "calculator-salariu-net-it",
  translationKey: "calculator-salariu-net-it",
  title: "Calculator Salariu Net IT 2026 – Impozitare Standard",
  description: "Calculator salariu net it în RON conform regulilor fiscale actuale. Calculează netul, CAS, CASS, impozitul și costul angajatorului.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculator Salariu Net IT 2026 – CAS, CASS & Impozit",
    metaDescription: "Calculator salariu net it în RON conform regulilor fiscale actuale. Calculează netul, CAS, CASS, impozitul și costul angajatorului.",
    keywords: [
      "calculator salariu net it",
      "calculator salarii it"
    ],
    h1Title: "Calculator Salariu Net IT – Simulare Fiscală 2026",
    faqs: calculatorSalariuNetItFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calculator-salariu-net-it"),
};
