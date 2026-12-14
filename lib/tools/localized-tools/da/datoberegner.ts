import { datoberegnerFaqs } from "@/components/localized-tools/da/datoberegner/faq";

export const daDatoberegner = {
  slug: "datoberegner",
  translationKey: "date-calculator",
  title: "Datoberegner og dato kalkulator",
  description: "Beregn automatisk dage mellem to datoer, uger, måneder og år samt ny dato ved at lægge dage til eller trække fra med vores gratis datoberegner.",
  isFree: true,
  seoConfig: {
    metaTitle: "Datoberegner & dato kalkulator – beregn dage automatisk",
    metaDescription: "Brug vores gratis datoberegner og dato kalkulator til automatisk at beregne dage mellem datoer, uger, år og ny dato med plus eller minus dage.",
    keywords: [
      "dato kalkulator",
      "datoberegner",
    ],
    h1Title: "Datoberegner og dato kalkulator – beregn dage og datoer automatisk",
    faqs: datoberegnerFaqs,
  },
  load: () => import("@/components/localized-tools/da/datoberegner"),
};
