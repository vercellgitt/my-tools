import { noBmiKalkulatorFaqs } from "@/components/localized-tools/no/bmi-kalkulator/faq";

export const noBmiKalkulator = {
  slug: "bmi-kalkulator",
  translationKey: "bmi-kalkulator",
  title: "BMI kalkulator",
  description: "Beregn din BMI / KMI automatisk med interaktiv BMI skala, sunt vektområde, mål-BMI og metrisk eller imperial enhet.",
  isFree: true,
  seoConfig: {
    metaTitle: "BMI kalkulator – Gratis KMI og body mass indeks kalkulator",
    metaDescription: "Bruk vår gratis BMI kalkulator for å beregne din KMI automatisk. Få body mass indeks, BMI skala, sunt vektområde og mål-BMI på sekunder.",
    keywords: [
      "bmi kalkulator",
      "bmi index kalkulator",
      "body mass indeks kalkulator",
      "kmi kalkulator",
      "bmi skala",
    ],
    h1Title: "BMI kalkulator – Gratis KMI og body mass indeks kalkulator",
    faqs: noBmiKalkulatorFaqs,
  },
  load: () => import("@/components/localized-tools/no/bmi-kalkulator"),
};
