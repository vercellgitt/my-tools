import { tidsberegnerFaqs } from "@/components/localized-tools/da/tidsberegner/faq";

export const daTidsberegner = {
  slug: "tidsberegner",
  translationKey: "time-calculator",
  title: "Tidsberegner, tid beregner og tidskalkulator",
  description: "Læg timer, minutter og sekunder sammen eller træk tid fra automatisk med vores tidsberegner, tid beregner og tidskalkulator.",
  isFree: true,
  seoConfig: {
    metaTitle: "Tidsberegner & tidskalkulator – beregn tid automatisk",
    metaDescription: "Brug vores tidsberegner og tidskalkulator til at lægge timer, minutter og sekunder sammen eller trække tid fra med automatisk beregning.",
    keywords: [
      "tidsberegner",
      "tid beregner",
      "tidskalkulator",
    ],
    h1Title: "Tidsberegner og tid beregner – tidskalkulator til timer, minutter og sekunder",
    faqs: tidsberegnerFaqs,
  },
  load: () => import("@/components/localized-tools/da/tidsberegner"),
};
