import { bmiCalculatorFaqs } from "@/components/localized-tools/id/bmi-calculator/faq";

export const idBmiCalculator = {
  slug: "kalkulator-bmi",
  locale: "id",
  translationKey: "kalkulator-bmi",
  title: "Kalkulator BMI Online",
  description:
    "Kalkulator BMI online gratis untuk cek BMI, hitung indeks massa tubuh, berat badan ideal, rentang normal, dan rekomendasi kesehatan secara otomatis.",
  isFree: true,
  seoConfig: {
    metaTitle: "Kalkulator BMI Online – Cek & Hitung BMI Gratis",
    metaDescription:
      "Kalkulator BMI online gratis untuk test BMI, cek BMI, hitung indeks massa tubuh, berat badan ideal, rentang normal, dan selisih berat badan otomatis di Indonesia.",
    keywords: [
      "kalkulator bmi",
      "test bmi",
      "cek bmi",
      "bmi cek",
      "hitung bmi",
      "bmi skala",
      "kalkulator bmi online",
      "bmi calculator indonesia",
      "bmi kalkulator indonesia",
      "cek indeks massa tubuh",
      "hitung bmi online",
    ],
    h1Title: "Kalkulator BMI Online – Cek & Hitung Indeks Massa Tubuh Otomatis",
    faqs: bmiCalculatorFaqs,
  },
  load: () => import("@/components/localized-tools/id/bmi-calculator"),
};