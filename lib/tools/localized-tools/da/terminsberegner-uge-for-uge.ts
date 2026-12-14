import { terminsberegnerFaqs } from "@/components/localized-tools/da/terminsberegner-uge-for-uge/faq";

export const daTerminsberegnerUgeForUge = {
  slug: "terminsberegner-uge-for-uge",
  translationKey: "due-date-calculator-week-by-week",
  title: "Terminsberegner uge for uge",
  description: "Brug vores terminsberegner uge for uge til automatisk at beregne terminsdato, graviditetsuge, trimester, fremdrift og dage tilbage.",
  isFree: true,
  seoConfig: {
    metaTitle: "Terminsberegner uge for uge – beregn termin automatisk",
    metaDescription: "Brug vores terminsberegner uge for uge til automatisk at beregne terminsdato, uge og dag, trimester samt dage tilbage til termin.",
    keywords: [
      "terminsberegner uge for uge",
    ],
    h1Title: "Terminsberegner uge for uge – beregn terminsdato, uge og trimester automatisk",
    faqs: terminsberegnerFaqs,
  },
  load: () => import("@/components/localized-tools/da/terminsberegner-uge-for-uge"),
};
