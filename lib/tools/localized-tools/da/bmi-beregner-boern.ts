import { daBmiBeregnerBoernFaqs } from "@/components/localized-tools/da/bmi-beregner-boern/faq";

export const daBmiBeregnerBoern = {
  slug: "bmi-beregner-boern",
  translationKey: "bmi-beregner-boern",
  title: "BMI Beregner Børn",
  description:
    "Beregn børns BMI med alders- og kønsspecifik WHO-percentil. Se automatisk kategori, referenceværdier og vækstskala.",
  isFree: true,
  seoConfig: {
    metaTitle: "BMI Beregner Børn – Beregn børns BMI med WHO-percentil",
    metaDescription:
      "Gratis BMI beregner børn. Beregn børns BMI automatisk ud fra køn, alder i år og måneder, højde og vægt med WHO vækstreference.",
    keywords: [
      "bmi beregner børn",
      "beregn bmi børn",
      "beregn børns bmi",
    ],
    h1Title: "BMI Beregner Børn – Beregn børns BMI med WHO-percentil",
    faqs: daBmiBeregnerBoernFaqs,
  },
  load: () => import("@/components/localized-tools/da/bmi-beregner-boern"),
};
