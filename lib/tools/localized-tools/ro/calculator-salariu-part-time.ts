import { calculatorSalariuPartTimeFaqs } from "@/components/localized-tools/ro/calculator-salariu-part-time/faq";

export const calculatorSalariuPartTime = {
  slug: "calculator-salariu-part-time",
  translationKey: "calculator-salariu-part-time",
  title: "Calculator Salariu Part Time 2, 4 și 6 Ore 2026",
  description: "Calculator salariu part time în RON. Compară contractul cu timp parțial față de normă întreagă și verifică contribuțiile.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculator Salariu Part Time – 2, 4 și 8 Ore pe Zi",
    metaDescription: "Calculator salariu part time în RON. Compară contractul cu timp parțial față de normă întreagă și verifică contribuțiile.",
    keywords: [
      "calculator salariu part time",
      "calculator salariu complet",
      "calcul salariu 4 ore",
      "calcul salariu 2 ore"
    ],
    h1Title: "Calculator Salariu Part Time – Comparație Normă Întreagă",
    faqs: calculatorSalariuPartTimeFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calculator-salariu-part-time"),
};
