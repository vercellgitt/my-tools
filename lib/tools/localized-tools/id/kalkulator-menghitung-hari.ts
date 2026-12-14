import { idKalkulatorMenghitungHariFaqs } from "@/components/localized-tools/id/kalkulator-menghitung-hari/faq";

export const idKalkulatorMenghitungHari = {
  slug: "kalkulator-menghitung-hari",
  translationKey: "days-between-dates-calculator",
  title: "Kalkulator Menghitung Hari",
  description:
    "Hitung selisih total hari, tahun, bulan, minggu, jam, hari kerja, akhir pekan, dan tahun kabisat 29 Februari antar dua tanggal secara otomatis.",
  isFree: true,
  seoConfig: {
    metaTitle: "Kalkulator Menghitung Hari – Selisih Tanggal & Hari Kerja",
    metaDescription:
      "Gunakan kalkulator menghitung hari gratis untuk menghitung selisih hari, minggu, jam, hari kerja, akhir pekan, dan tahun kabisat antar dua tanggal.",
    keywords: [
      "Kalkulator menghitung hari",
      "kalkulator Hari",
      "hitung selisih hari",
      "kalkulator jumlah hari",
    ],
    h1Title: "Kalkulator Menghitung Hari & Selisih Tanggal",
    faqs: idKalkulatorMenghitungHariFaqs,
  },
  load: () => import("@/components/localized-tools/id/kalkulator-menghitung-hari"),
};