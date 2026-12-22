import { daIdealvaegtBeregnerFaqs } from "@/components/localized-tools/da/idealvaegt-beregner/faq";

export const daIdealvaegtBeregner = {
  slug: "idealvaegt-beregner",
  translationKey: "idealvaegt-beregner",
  title: "Idealvægt Beregner",
  description:
    "Beregn din idealvægt automatisk ud fra køn, alder og højde. Sammenlign Devine, Robinson, Miller og Hamwi formler med sundt BMI-interval.",
  isFree: true,
  seoConfig: {
    metaTitle: "Idealvægt Beregner – Beregn din idealvægt og sunde vægt",
    metaDescription:
      "Gratis idealvægt beregner. Beregn idealvægt automatisk og sammenlign Devine, Robinson, Miller og Hamwi formler samt dit sunde vægtinterval.",
    keywords: [
      "idealvægt beregner",
      "beregn idealvægt",
      "beregning af idealvægt",
    ],
    h1Title: "Idealvægt Beregner – Beregn din idealvægt og sunde vægtinterval",
    faqs: daIdealvaegtBeregnerFaqs,
  },
  load: () => import("@/components/localized-tools/da/idealvaegt-beregner"),
};
