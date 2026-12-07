import { idealBodyWeightFaqs } from "@/components/localized-tools/id/ideal-body-weight-calculator/faq";

export const idIdealBodyWeightCalculator = {
  slug: "kalkulator-berat-badan-ideal",
  locale: "id",
  translationKey: "ideal_body_weight_calculator",
  title: "Kalkulator Berat Badan Ideal",
  description:
    "Kalkulator berat badan ideal otomatis untuk menghitung target berat badan, rentang normal, selisih kilogram, persentase perbedaan, dan rekomendasi kesehatan.",
  isFree: true,
  seoConfig: {
    metaTitle: "Kalkulator Berat Badan Ideal – Hitung Target & Selisih",
    metaDescription:
      "Gunakan kalkulator berat badan ideal gratis untuk mengetahui berat badan ideal, rentang normal, selisih berat badan, dan persentase perbedaan otomatis.",
    keywords: [
      "kalkulator berat badan ideal",
      "hitung berat badan ideal",
      "berat badan ideal wanita dan pria",
      "rentang berat badan normal",
      "selisih berat badan",
      "cek berat badan ideal",
    ],
    h1Title: "Kalkulator Berat Badan Ideal – Hitung Target & Selisih Otomatis",
    faqs: idealBodyWeightFaqs,
  },
  load: () => import("@/components/localized-tools/id/ideal-body-weight-calculator"),
};