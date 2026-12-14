import { idKalkulatorJamKeMenitFaqs } from "@/components/localized-tools/id/kalkulator-jam-ke-menit/faq";

export const idKalkulatorJamKeMenit = {
  slug: "kalkulator-jam-ke-menit",
  translationKey: "hours-to-minutes-calculator",
  title: "Kalkulator Jam ke Menit",
  description:
    "Konversi jam desimal atau jam dan menit ke total menit, detik, format JJ:MM, jam desimal, mode balik menit ke jam, serta hitung upah per jam.",
  isFree: true,
  seoConfig: {
    metaTitle: "Kalkulator Jam ke Menit – Konversi Jam, Menit & Upah",
    metaDescription:
      "Gunakan kalkulator jam ke menit gratis untuk mengubah jam ke menit, detik, jam desimal, dan JJ:MM lengkap dengan mode balik serta tarif per jam.",
    keywords: [
      "Kalkulator jam ke menit",
      "konversi jam ke menit",
      "menit ke jam",
      "hitung jam kerja ke menit",
    ],
    h1Title: "Kalkulator Jam ke Menit & Konversi Waktu",
    faqs: idKalkulatorJamKeMenitFaqs,
  },
  load: () => import("@/components/localized-tools/id/kalkulator-jam-ke-menit"),
};