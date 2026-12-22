import { feriepengeBeregnerFaqs } from "@/components/localized-tools/da/feriepenge-beregner/faq";

export const feriepengeBeregner = {
  slug: "feriepenge-beregner",
  translationKey: "feriepenge-beregner",
  title: "Feriepenge beregner",
  description: "Feriepenge beregner til beregn feriepenge, AM-bidrag, ferietillæg og optjente feriedage. Nem og præcis beregning.",
  isFree: true,
  seoConfig: {
    metaTitle: "Feriepenge beregner – Beregn feriepenge og skat",
    metaDescription: "Feriepenge beregner til beregn feriepenge, AM-bidrag, ferietillæg og optjente feriedage. Nem og præcis beregning.",
    keywords: ["feriepenge beregner", "beregn feriepenge", "beregning af feriepenge", "feriepenge beregning", "beregne feriepenge", "beregning feriepenge", "feriepenge beregn"],
    h1Title: "Feriepenge beregner – Beregn feriepenge og skat",
    faqs: feriepengeBeregnerFaqs,
  },
  load: () => import("@/components/localized-tools/da/feriepenge-beregner"),
};
