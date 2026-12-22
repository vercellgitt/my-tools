import { noTimelonnKalkulatorFaqs } from "@/components/localized-tools/no/timelonn-kalkulator/faq";

export const noTimelonnKalkulator = {
  slug: "timelonn-kalkulator",
  translationKey: "timelonn-kalkulator",
  title: "Timelønn kalkulator – Regn om timelønn til års- og månedslønn",
  description: "Beregn daglønn, ukelønn, månedslønn, årslønn, netto timelønn, overtid og feriepenger automatisk.",
  isFree: true,
  seoConfig: {
    metaTitle: "Timelønn kalkulator – Beregn lønn per dag, måned og år",
    metaDescription: "Med vår timelønn kalkulator ser du raskt daglønn, ukelønn, månedslønn, årslønn, overtid og feriepenger. Enkel lønnskalkulator timelønn på nett.",
    keywords: [
      "timelønn kalkulator",
      "lønnskalkulator timelønn",
      "timelønns kalkulator"
],
    h1Title: "Timelønn kalkulator – Regn ut månedslønn, årslønn og overtid",
    faqs: noTimelonnKalkulatorFaqs,
  },
  load: () => import("@/components/localized-tools/no/timelonn-kalkulator"),
};
