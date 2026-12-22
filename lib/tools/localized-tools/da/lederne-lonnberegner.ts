import { lederneLonnberegnerFaqs } from "@/components/localized-tools/da/lederne-lonnberegner/faq";

export const lederneLonnberegner = {
  slug: "lederne-lonnberegner",
  translationKey: "lederne-lonnberegner",
  title: "Lederne lønberegner",
  description: "Lederne lønberegner til sammenligning af lederløn, bonus, pension og percentiler. Hurtig og overskuelig beregning.",
  isFree: true,
  seoConfig: {
    metaTitle: "Lederne lønberegner – Beregn lederløn og bonus",
    metaDescription: "Lederne lønberegner til sammenligning af lederløn, bonus, pension og percentiler. Hurtig og overskuelig beregning.",
    keywords: ["lederne lønberegner"],
    h1Title: "Lederne lønberegner – Beregn lederløn og bonus",
    faqs: lederneLonnberegnerFaqs,
  },
  load: () => import("@/components/localized-tools/da/lederne-lonnberegner"),
};
