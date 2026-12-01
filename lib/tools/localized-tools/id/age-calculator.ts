import { idAgeCalculatorFaqs } from "@/components/localized-tools/id/age-calculator/faq";

export const idAgeCalculator = {
  slug: "kalkulator-usia",
  translationKey: "age-calculator",
  title: "Kalkulator Usia",
  description: "Hitung usia tepat Anda dalam tahun, bulan, hari, dan total waktu berdasarkan tanggal lahir.",
  isFree: true,
  seoConfig: {
    metaTitle: "Kalkulator Usia – Hitung Umur Tepat dalam Tahun, Bulan, dan Hari",
    metaDescription: "Gunakan kalkulator usia gratis untuk mengetahui umur, ulang tahun berikutnya, dan total waktu berdasarkan tanggal lahir dan tanggal perhitungan.",
    keywords: ["kalkulator usia", "kalkulator umur", "hitung umur dari tanggal lahir", "usia tepat"],
    h1Title: "Kalkulator Usia",
    faqs: idAgeCalculatorFaqs,
  },
  load: () => import("@/components/localized-tools/id/age-calculator"),
};
