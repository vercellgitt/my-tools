import { noNitoLonnskalkulatorFaqs } from "@/components/localized-tools/no/nito-lonnskalkulator/faq";

export const noNitoLonnskalkulator = {
  slug: "nito-lonnskalkulator",
  translationKey: "nito-lonnskalkulator",
  title: "NITO lønnskalkulator – Sammenlign ingeniørlønn",
  description: "Sammenlign månedslønn, bonus og faste tillegg mot estimert gjennomsnitt, median og kvartiler for ingeniører.",
  isFree: true,
  seoConfig: {
    metaTitle: "NITO lønnskalkulator – Beregn lønn og kvartiler",
    metaDescription: "Med NITO lønnskalkulator ser du total årslønn, månedslønn, gjennomsnittslønn, medianlønn, kvartillønn og lønnsforskjell i prosent.",
    keywords: [
      "nito lønnskalkulator",
      "ingeniørlønn",
      "nito lønnsstatistikk",
      "kvartillønn"
],
    h1Title: "NITO lønnskalkulator – Beregn ingeniørlønn og medianlønn",
    faqs: noNitoLonnskalkulatorFaqs,
  },
  load: () => import("@/components/localized-tools/no/nito-lonnskalkulator"),
};
