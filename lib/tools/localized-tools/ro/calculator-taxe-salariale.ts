import { calculatorTaxeSalarialeFaqs } from "@/components/localized-tools/ro/calculator-taxe-salariale/faq";

export const calculatorTaxeSalariale = {
  slug: "calculator-taxe-salariale",
  translationKey: "calculator-taxe-salariale",
  title: "Calculator Taxe Salariale România 2026",
  description: "Calculator taxe salariale actualizat 2026. Vezi cota efectivă de taxare, CAS 25%, CASS 10%, impozit 10% și CAM 2,25% automat.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculator Taxe Salariale – CAS, CASS, Impozit & CAM",
    metaDescription: "Calculator taxe salariale actualizat 2026. Vezi cota efectivă de taxare, CAS 25%, CASS 10%, impozit 10% și CAM 2,25% automat.",
    keywords: [
      "calculator taxe salariale",
      "calculator impozit salariu",
      "calcul taxe salarii",
      "calcul taxe salar"
    ],
    h1Title: "Calculator Taxe Salariale – Analiză Completă Contribuții",
    faqs: calculatorTaxeSalarialeFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calculator-taxe-salariale"),
};
