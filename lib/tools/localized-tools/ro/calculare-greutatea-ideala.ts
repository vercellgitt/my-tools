import { roCalculareGreutateaIdealaFaqs } from "@/components/localized-tools/ro/calculare-greutatea-ideala/faq";

export const roCalculareGreutateaIdeala = {
  slug: "calculare-greutatea-ideala",
  translationKey: "calculare-greutatea-ideala",
  title: "Calculator Greutate Ideală",
  description: "Află greutatea ideală folosind formulele Devine, Robinson și Miller, comparate cu greutatea actuală.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculare Greutatea Ideală – Devine, Robinson și Miller",
    metaDescription: "Calculează automat greutatea ideală cu formulele Devine, Robinson și Miller. Compară rezultatele cu greutatea actuală și intervalul sănătos IMC.",
    keywords: [
      "calculare greutatea ideala",
    ],
    h1Title: "Calculare Greutatea Ideală – Formulele Devine, Robinson și Miller",
    faqs: roCalculareGreutateaIdealaFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calculare-greutatea-ideala"),
};
