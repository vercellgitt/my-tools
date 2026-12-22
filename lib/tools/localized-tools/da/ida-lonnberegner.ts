import { idaLonnberegnerFaqs } from "@/components/localized-tools/da/ida-lonnberegner/faq";

export const idaLonnberegner = {
  slug: "ida-lonnberegner",
  translationKey: "ida-lonnberegner",
  title: "IDA lønberegner",
  description: "IDA lønberegner til lønberegner ida og løn beregner ida. Sammenlign medianløn, kvartiler og årsløn på dansk.",
  isFree: true,
  seoConfig: {
    metaTitle: "IDA lønberegner – Sammenlign løn for ingeniører",
    metaDescription: "IDA lønberegner til lønberegner ida og løn beregner ida. Sammenlign medianløn, kvartiler og årsløn på dansk.",
    keywords: ["ida lønberegner", "lønberegner ida", "løn beregner ida"],
    h1Title: "IDA lønberegner – Sammenlign løn for ingeniører",
    faqs: idaLonnberegnerFaqs,
  },
  load: () => import("@/components/localized-tools/da/ida-lonnberegner"),
};
