import { idKalkulatorTanggalFaqs } from "@/components/localized-tools/id/kalkulator-tanggal/faq";

export const idKalkulatorTanggal = {
  slug: "kalkulator-tanggal",
  translationKey: "date-calculator",
  title: "Kalkulator Tanggal",
  description:
    "Hitung tambah atau kurang tahun, bulan, minggu, dan hari dari tanggal mulai secara otomatis dengan opsi hari kerja dan info tahun kabisat.",
  isFree: true,
  seoConfig: {
    metaTitle: "Kalkulator Tanggal – Hitung Tambah & Kurang Hari Online",
    metaDescription:
      "Gunakan kalkulator tanggal gratis untuk menambah atau mengurangi hari, minggu, bulan, dan tahun secara otomatis lengkap dengan info hari kerja dan tahun kabisat.",
    keywords: [
      "Kalkulator tanggal",
      "kalkulator tanggal online",
      "hitung tambah hari",
      "kalkulator hari kerja",
    ],
    h1Title: "Kalkulator Tanggal Online Akurat",
    faqs: idKalkulatorTanggalFaqs,
  },
  load: () => import("@/components/localized-tools/id/kalkulator-tanggal"),
};