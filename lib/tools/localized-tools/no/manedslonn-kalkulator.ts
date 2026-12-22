import { noManedslonnKalkulatorFaqs } from "@/components/localized-tools/no/manedslonn-kalkulator/faq";

export const noManedslonnKalkulator = {
  slug: "manedslonn-kalkulator",
  translationKey: "manedslonn-kalkulator",
  title: "Månedslønn kalkulator – Beregn netto og brutto per måned",
  description: "Beregn brutto og netto månedslønn, årslønn, timelønn, ukelønn, daglønn og månedlig skatt umiddelbart.",
  isFree: true,
  seoConfig: {
    metaTitle: "Månedslønn kalkulator – Finn netto lønn og årslønn",
    metaDescription: "Bruk vår månedslønn kalkulator for å finne brutto og netto månedslønn, årslønn, timelønn og skatt. Nøyaktig lønnskalkulator månedslønn på nett.",
    keywords: [
      "månedslønn kalkulator",
      "lønnskalkulator månedslønn",
      "netto månedslønn"
],
    h1Title: "Månedslønn kalkulator – Beregn netto månedslønn og årslønn",
    faqs: noManedslonnKalkulatorFaqs,
  },
  load: () => import("@/components/localized-tools/no/manedslonn-kalkulator"),
};
