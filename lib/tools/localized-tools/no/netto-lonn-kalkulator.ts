import { noNettoLonnKalkulatorFaqs } from "@/components/localized-tools/no/netto-lonn-kalkulator/faq";

export const noNettoLonnKalkulator = {
  slug: "netto-lonn-kalkulator",
  translationKey: "netto-lonn-kalkulator",
  title: "Netto lønn kalkulator – Finn ut hva du får utbetalt",
  description: "Regn ut netto månedslønn og årslønn med hensyn til skatteår, gjeldsrenter, fagforeningskontingent, pensjon og reisefradrag.",
  isFree: true,
  seoConfig: {
    metaTitle: "Netto lønn kalkulator – Beregn lønn etter skatt i Norge",
    metaDescription: "Gratis netto lønn kalkulator som viser hva du får utbetalt etter skatt, gjeldsrenter, fagforening, pensjon og reisefradrag i Norge.",
    keywords: [
      "netto lønn kalkulator",
      "lønn etter skatt",
      "skattefradrag",
      "effektiv skatteprosent"
],
    h1Title: "Netto lønn kalkulator – Beregn utbetalt lønn etter skatt",
    faqs: noNettoLonnKalkulatorFaqs,
  },
  load: () => import("@/components/localized-tools/no/netto-lonn-kalkulator"),
};
