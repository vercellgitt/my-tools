import { noBmiKalkulatorBarnFaqs } from "@/components/localized-tools/no/bmi-kalkulator-barn/faq";

export const noBmiKalkulatorBarn = {
  slug: "bmi-kalkulator-barn",
  translationKey: "bmi-kalkulator-barn",
  title: "BMI kalkulator barn",
  description: "Automatisk BMI kalkulator barn med Iso-KMI for jenter og gutter (2–18 år), estimert percentil og interaktiv vekstkurve.",
  isFree: true,
  seoConfig: {
    metaTitle: "BMI kalkulator barn – Iso-KMI og vekstkurve for barn",
    metaDescription: "Beregn barnets BMI med vår gratis BMI kalkulator barn basert på Iso-KMI. Få percentil-estimat og interaktiv vekstkurve for jenter og gutter 2–18 år.",
    keywords: [
      "bmi kalkulator barn",
      "bmi barn kalkulator",
    ],
    h1Title: "BMI kalkulator barn – Iso-KMI og vekstkurve for barn",
    faqs: noBmiKalkulatorBarnFaqs,
  },
  load: () => import("@/components/localized-tools/no/bmi-kalkulator-barn"),
};
