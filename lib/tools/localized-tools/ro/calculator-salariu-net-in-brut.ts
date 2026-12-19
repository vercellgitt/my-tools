import { calculatorSalariuNetInBrutFaqs } from "@/components/localized-tools/ro/calculator-salariu-net-in-brut/faq";

export const calculatorSalariuNetInBrut = {
  slug: "calculator-salariu-net-in-brut",
  translationKey: "calculator-salariu-net-in-brut",
  title: "Calculator Salariu Net în Brut România 2026",
  description: "Calculator salariu net in brut rapid și precis. Transformă salariul net dorit în salariu brut, CAS, CASS, impozit și cost angajator.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculator Salariu Net în Brut – Află Brutul în RON",
    metaDescription: "Calculator salariu net in brut rapid și precis. Transformă salariul net dorit în salariu brut, CAS, CASS, impozit și cost angajator.",
    keywords: [
      "calculator salariu net in brut",
      "calcul salar brut din net",
      "calcul salariu brut din net",
      "calcul salariu net brut",
      "salariu net to brut"
    ],
    h1Title: "Calculator Salariu Net în Brut – Conversie Automată RON",
    faqs: calculatorSalariuNetInBrutFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calculator-salariu-net-in-brut"),
};
