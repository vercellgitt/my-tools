import { noArslonnKalkulatorFaqs } from "@/components/localized-tools/no/arslonn-kalkulator/faq";

export const noArslonnKalkulator = {
  slug: "arslonn-kalkulator",
  translationKey: "arslonn-kalkulator",
  title: "Årslønn kalkulator – Finn måneds-, uke- og timelønn",
  description: "Gjør om årslønn til månedslønn, ukelønn, daglønn og timelønn med automatisk skatte- og feriepengeberegning.",
  isFree: true,
  seoConfig: {
    metaTitle: "Årslønn kalkulator – Regn om årslønn til måned og time",
    metaDescription: "Med denne årslønn kalkulatoren kan du beregne månedslønn, ukelønn, daglønn, timelønn, netto årslønn, skatt og feriepenger automatisk og gratis.",
    keywords: [
      "årslønn kalkulator",
      "brutto årslønn",
      "netto årslønn",
      "feriepenger"
],
    h1Title: "Årslønn kalkulator – Beregn månedslønn, timelønn og feriepenger",
    faqs: noArslonnKalkulatorFaqs,
  },
  load: () => import("@/components/localized-tools/no/arslonn-kalkulator"),
};
