import { idKalkulatorDurasiWaktuFaqs } from "@/components/localized-tools/id/kalkulator-durasi-waktu/faq";

export const idKalkulatorDurasiWaktu = {
  slug: "kalkulator-durasi-waktu",
  translationKey: "time-duration-calculator",
  title: "Kalkulator Durasi Waktu",
  description:
    "Hitung selisih waktu mulai dan selesai dalam jam, menit, detik, dan jam desimal lengkap dengan waktu istirahat, lintas hari, serta multi-sesi.",
  isFree: true,
  seoConfig: {
    metaTitle: "Kalkulator Durasi Waktu – Hitung Selisih Jam & Menit",
    metaDescription:
      "Gunakan kalkulator durasi waktu gratis untuk menghitung jam, menit, detik, dan jam desimal termasuk waktu istirahat, lintas hari, dan multi-sesi.",
    keywords: [
      "Kalkulator durasi waktu",
      "kalkulator waktu",
      "kalkulator jam dan menit",
      "hitung selisih waktu",
    ],
    h1Title: "Kalkulator Durasi Waktu & Selisih Jam",
    faqs: idKalkulatorDurasiWaktuFaqs,
  },
  load: () => import("@/components/localized-tools/id/kalkulator-durasi-waktu"),
};