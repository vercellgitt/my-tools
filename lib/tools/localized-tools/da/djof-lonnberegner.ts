import { djofLonnberegnerFaqs } from "@/components/localized-tools/da/djof-lonnberegner/faq";

export const djofLonnberegner = {
  slug: "djof-lonnberegner",
  translationKey: "djof-lonnberegner",
  title: "Djøf lønberegner",
  description: "Djøf lønberegner til lønberegner djøf. Se forventet løn, medianløn, pension og årsløn på dansk.",
  isFree: true,
  seoConfig: {
    metaTitle: "Djøf lønberegner – Løn inkl. pension for akademikere",
    metaDescription: "Djøf lønberegner til lønberegner djøf. Se forventet løn, medianløn, pension og årsløn på dansk.",
    keywords: ["djøf lønberegner", "lønberegner djøf"],
    h1Title: "Djøf lønberegner – Løn inkl. pension for akademikere",
    faqs: djofLonnberegnerFaqs,
  },
  load: () => import("@/components/localized-tools/da/djof-lonnberegner"),
};
