import { dmLonnberegnerFaqs } from "@/components/localized-tools/da/dm-lonnberegner/faq";

export const dmLonnberegner = {
  slug: "dm-lonnberegner",
  translationKey: "dm-lonnberegner",
  title: "DM lønberegner",
  description: "DM lønberegner til beregning af grundløn, pension, tillæg og samlet årsløn for akademikere i Danmark.",
  isFree: true,
  seoConfig: {
    metaTitle: "DM lønberegner – Beregn årsløn, pension og tillæg",
    metaDescription: "DM lønberegner til beregning af grundløn, pension, tillæg og samlet årsløn for akademikere i Danmark.",
    keywords: ["dm lønberegner"],
    h1Title: "DM lønberegner – Beregn årsløn, pension og tillæg",
    faqs: dmLonnberegnerFaqs,
  },
  load: () => import("@/components/localized-tools/da/dm-lonnberegner"),
};
