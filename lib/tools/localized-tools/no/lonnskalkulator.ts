import { noLonnskalkulatorFaqs } from "@/components/localized-tools/no/lonnskalkulator/faq";

export const noLonnskalkulator = {
  slug: "lonnskalkulator",
  translationKey: "lonnskalkulator",
  title: "Lønnskalkulator – Beregn brutto og netto lønn",
  description: "Gratis norsk lønnskalkulator som beregner brutto årslønn, månedslønn, timelønn, netto lønn og total skatt automatisk.",
  isFree: true,
  seoConfig: {
    metaTitle: "Lønnskalkulator – Beregn brutto og netto lønn raskt",
    metaDescription: "Bruk vår gratis lønnskalkulator for å beregne brutto og netto lønn per år, måned og time. Enkel lønns kalkulator med skatt, bonus og fradrag i Norge.",
    keywords: [
      "lønnskalkulator",
      "lønns kalkulator",
      "brutto lønn",
      "netto lønn",
      "timelønn"
],
    h1Title: "Lønnskalkulator – Beregn brutto, netto og timelønn i Norge",
    faqs: noLonnskalkulatorFaqs,
  },
  load: () => import("@/components/localized-tools/no/lonnskalkulator"),
};
