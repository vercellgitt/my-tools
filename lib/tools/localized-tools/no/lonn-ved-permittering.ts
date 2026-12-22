import { noLonnVedPermitteringFaqs } from "@/components/localized-tools/no/lonn-ved-permittering/faq";

export const noLonnVedPermittering = {
  slug: "lonn-ved-permittering",
  translationKey: "lonn-ved-permittering",
  title: "Lønn ved permittering – Beregn dagpenger og inntektstap",
  description: "Finn ut hva du mottar fra arbeidsgiver og NAV ved hel eller delvis permittering.",
  isFree: true,
  seoConfig: {
    metaTitle: "Lønn ved permittering – Beregn dagpenger fra NAV",
    metaDescription: "Beregn lønn ved permittering raskt. Se lønn fra arbeidsgiver, estimerte dagpenger fra NAV, månedlig inntekt, inntektstap og netto inntekt.",
    keywords: [
      "lønn ved permittering",
      "dagpenger NAV",
      "permitteringsprosent",
      "inntektstap"
],
    h1Title: "Lønn ved permittering – Kalkulator for dagpenger og inntektstap",
    faqs: noLonnVedPermitteringFaqs,
  },
  load: () => import("@/components/localized-tools/no/lonn-ved-permittering"),
};
