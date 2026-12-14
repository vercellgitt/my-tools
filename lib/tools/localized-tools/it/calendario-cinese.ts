import { itCalendarioCineseFaqs } from "@/components/localized-tools/it/calendario-cinese/faq";

export const itCalendarioCinese = {
  slug: "calendario-cinese",
  translationKey: "tools.itCalendarioCinese",
  title: "Convertitore Calendario Cinese e Zodiaco",
  description: "Converti qualsiasi data gregoriana nel calendario cinese con segno zodiacale, elemento dei cinque cicli e anno lunisolare tradizionale.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calendario Cinese: Segni Zodiacali, Elementi e Date",
    metaDescription: "Scopri il calendario cinese con conversione immediata dell'anno, segno zodiacale cinese, elemento e fasi lunisolari tradizionali.",
    keywords: ["calendario cinese", "zodiaco cinese", "anno lunare cinese", "capodanno cinese"],
    h1Title: "Calendario Cinese – Segni Zodiacali, Elementi e Date",
    faqs: itCalendarioCineseFaqs,
  },
  load: () => import("@/components/localized-tools/it/calendario-cinese"),
};
