import { jobindexLonnberegnerFaqs } from "@/components/localized-tools/da/jobindex-lonnberegner/faq";

export const jobindexLonnberegner = {
  slug: "jobindex-lonnberegner",
  translationKey: "jobindex-lonnberegner",
  title: "Jobindex lønberegner",
  description: "Jobindex lønberegner til lønberegner jobindex. Sammenlign forventet månedsløn, medianløn og årsløn på dansk.",
  isFree: true,
  seoConfig: {
    metaTitle: "Jobindex lønberegner – Tjek lønstatistik og interval",
    metaDescription: "Jobindex lønberegner til lønberegner jobindex. Sammenlign forventet månedsløn, medianløn og årsløn på dansk.",
    keywords: ["jobindex lønberegner", "lønberegner jobindex"],
    h1Title: "Jobindex lønberegner – Tjek lønstatistik og interval",
    faqs: jobindexLonnberegnerFaqs,
  },
  load: () => import("@/components/localized-tools/da/jobindex-lonnberegner"),
};
