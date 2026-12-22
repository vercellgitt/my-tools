import { noSkattekalkulatorPensjonFaqs } from "@/components/localized-tools/no/skattekalkulator-pensjon/faq";

export const noSkattekalkulatorPensjon = {
  slug: "skattekalkulator-pensjon",
  translationKey: "skattekalkulator-pensjon",
  title: "Skattekalkulator pensjon – Beregn skatt på pensjon",
  description: "Enkel skattekalkulator for pensjonister i Norge med pensjonsskattefradrag, rentefradrag og effektiv skatt.",
  isFree: true,
  seoConfig: {
    metaTitle: "Skattekalkulator pensjon – Beregn netto pensjon etter skatt",
    metaDescription: "Bruk vår skattekalkulator pensjon for å finne årlig skatt, netto pensjon, månedlig utbetaling, effektiv skatteprosent og samlet skattefradrag.",
    keywords: [
      "skattekalkulator pensjon",
      "skatt på pensjon",
      "netto pensjon",
      "pensjonsskattefradrag"
],
    h1Title: "Skattekalkulator pensjon – Beregn skatt og netto utbetaling",
    faqs: noSkattekalkulatorPensjonFaqs,
  },
  load: () => import("@/components/localized-tools/no/skattekalkulator-pensjon"),
};
