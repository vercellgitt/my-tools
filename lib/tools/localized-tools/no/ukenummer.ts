import { ukenummerFaqs } from "@/components/localized-tools/no/ukenummer/faq";

export const noUkenummerKalkulator = {
  slug: "ukenummer-kalkulator",
  translationKey: "week-number-calculator",
  title: "Ukenummer Kalkulator",
  description:
    "Finn riktig ISO 8601 ukenummer, startdato og sluttdato for enhver dato eller år og uke automatisk med vår ukenummer kalkulator.",
  isFree: true,
  seoConfig: {
    metaTitle: "Ukenummer Kalkulator – ISO 8601 ukenummer og datoer",
    metaDescription:
      "Finn ukenummer, uke nummer og ukenumre etter ISO 8601 automatisk. Se start- og sluttdato for uken samt antall uker i valgt år.",
    keywords: [
      "ukenummer",
      "uke nummer",
      "ukenumre",
      "ukenummer kalkulator",
    ],
    h1Title: "Ukenummer Kalkulator – Finn ISO 8601 ukenummer, start og slutt automatisk",
    faqs: ukenummerFaqs,
  },
  load: () => import("@/components/localized-tools/no/ukenummer"),
};
