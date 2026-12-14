import { kalorieberegnerFaqs } from "@/components/localized-tools/da/kalorieberegner/faq";

export const daKalorieberegner = {
  slug: "kalorieberegner",
  translationKey: "calorie-calculator",
  title: "Kalorieberegner – beregn kaloriebehov og kalorieindtag",
  description: "Brug vores kalorieberegner til at beregn kaloriebehov (BMR og TDEE), beregn kalorieindtag efter mål samt protein, kulhydrater og fedt.",
  isFree: true,
  seoConfig: {
    metaTitle: "Kalorieberegner – beregn kaloriebehov & kalorieindtag",
    metaDescription: "Brug vores kalorieberegner til automatisk at beregn kaloriebehov (BMR, TDEE) og beregn kalorieindtag med protein, kulhydrater og fedt.",
    keywords: [
      "kalorieberegner",
      "beregn kaloriebehov",
      "beregn kalorieindtag",
    ],
    h1Title: "Kalorieberegner – beregn kaloriebehov og beregn kalorieindtag automatisk",
    faqs: kalorieberegnerFaqs,
  },
  load: () => import("@/components/localized-tools/da/kalorieberegner"),
};
