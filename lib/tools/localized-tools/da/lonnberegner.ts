import { lonnberegnerFaqs } from "@/components/localized-tools/da/lonnberegner/faq";

export const lonnberegner = {
  slug: "lonnberegner",
  translationKey: "lonnberegner",
  title: "Lønberegner",
  description: "Gratis lønberegner til beregn løn, månedsløn, årsløn, pension og feriepenge. Automatisk udregning af løn uden knap.",
  isFree: true,
  seoConfig: {
    metaTitle: "Lønberegner – Beregn løn, timeløn og årsløn gratis",
    metaDescription: "Gratis lønberegner til beregn løn, månedsløn, årsløn, pension og feriepenge. Automatisk udregning af løn uden knap.",
    keywords: ["lønberegner", "beregn løn", "beregn din løn", "beregning af løn", "lønberegner gratis", "beregn min løn", "udregning af løn", "beregne løn", "beregning løn", "beregnløn"],
    h1Title: "Lønberegner – Beregn løn og samlet lønpakke",
    faqs: lonnberegnerFaqs,
  },
  load: () => import("@/components/localized-tools/da/lonnberegner"),
};
