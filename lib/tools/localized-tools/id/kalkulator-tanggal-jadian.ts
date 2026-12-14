import { idKalkulatorTanggalJadianFaqs } from "@/components/localized-tools/id/kalkulator-tanggal-jadian/faq";

export const idKalkulatorTanggalJadian = {
  slug: "kalkulator-tanggal-jadian",
  translationKey: "anniversary-date-calculator",
  title: "Kalkulator Tanggal Jadian",
  description:
    "Hitung lama kebersamaan dalam tahun, bulan, hari, minggu, jam, menit, detik, hitung mundur peringatan, dan milestone 100 hingga 1.000 hari.",
  isFree: true,
  seoConfig: {
    metaTitle: "Kalkulator Tanggal Jadian – Hitung Hari Jadi & Milestone",
    metaDescription:
      "Gunakan kalkulator tanggal jadian gratis untuk menghitung durasi hari, minggu, jam, hitung mundur peringatan, dan milestone 100 sampai 1.000 hari.",
    keywords: [
      "Kalkulator tanggal jadian",
      "kalkulator hari jadi",
      "hitung milestone jadian",
      "hitung mundur anniversary",
    ],
    h1Title: "Kalkulator Tanggal Jadian & Milestone",
    faqs: idKalkulatorTanggalJadianFaqs,
  },
  load: () => import("@/components/localized-tools/id/kalkulator-tanggal-jadian"),
};