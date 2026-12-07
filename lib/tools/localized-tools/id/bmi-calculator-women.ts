import { bmiCalculatorWomenFaqs } from "@/components/localized-tools/id/bmi-calculator-women/faq";

export const idBmiCalculatorWomen = {
  slug: "cara-hitung-bmi-wanita",
  locale: "id",
  translationKey: "bmi_calculator_women",
  title: "Cara Hitung BMI Wanita",
  description:
    "Panduan dan kalkulator cara hitung bmi wanita otomatis lengkap dengan kategori BMI, rasio pinggang terhadap tinggi, kebutuhan kalori harian, dan rekomendasi kesehatan.",
  isFree: true,
  seoConfig: {
    metaTitle: "Cara Hitung BMI Wanita – Kalkulator BMI & Kalori Gratis",
    metaDescription:
      "Pelajari cara hitung bmi wanita secara otomatis dengan berat badan, tinggi badan, lingkar pinggang, dan tingkat aktivitas untuk mengetahui BMI serta kalori harian.",
    keywords: [
      "cara hitung bmi wanita",
      "hitung bmi wanita",
      "kalkulator bmi wanita",
      "cek bmi wanita",
      "bmi wanita normal",
      "rasio pinggang terhadap tinggi",
      "kebutuhan kalori harian wanita",
    ],
    h1Title: "Cara Hitung BMI Wanita – Kalkulator Indeks Massa Tubuh & Kalori",
    faqs: bmiCalculatorWomenFaqs,
  },
  load: () => import("@/components/localized-tools/id/bmi-calculator-women"),
};