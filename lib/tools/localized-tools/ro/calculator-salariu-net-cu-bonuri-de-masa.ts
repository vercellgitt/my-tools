import { calculatorSalariuNetCuBonuriDeMasaFaqs } from "@/components/localized-tools/ro/calculator-salariu-net-cu-bonuri-de-masa/faq";

export const calculatorSalariuNetCuBonuriDeMasa = {
  slug: "calculator-salariu-net-cu-bonuri-de-masa",
  translationKey: "calculator-salariu-net-cu-bonuri-de-masa",
  title: "Calculator Salariu Net cu Bonuri de Masă 2026",
  description: "Calculator salariu net cu bonuri de masa în RON. Află salariul net cash, valoarea tichetelor de masă și venitul cumulat.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculator Salariu Net cu Bonuri de Masă – Total RON",
    metaDescription: "Calculator salariu net cu bonuri de masa în RON. Află salariul net cash, valoarea tichetelor de masă și venitul cumulat.",
    keywords: [
      "calculator salariu net cu bonuri de masa"
    ],
    h1Title: "Calculator Salariu Net cu Bonuri de Masă – Venit Total",
    faqs: calculatorSalariuNetCuBonuriDeMasaFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calculator-salariu-net-cu-bonuri-de-masa"),
};
