import { itCalendarioOnlineGratisFaqs } from "@/components/localized-tools/it/calendario-online-gratis/faq";

export const itCalendarioOnlineGratis = {
  slug: "calendario-online-gratis",
  translationKey: "tools.itCalendarioOnlineGratis",
  title: "Calendario Online Mensile",
  description: "Esplora il calendario online mese per mese da gennaio a dicembre con navigazione immediata, giorni della settimana e pianificazione giornaliera.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calendario Online Gratis: Mesi da Gennaio a Dicembre",
    metaDescription: "Usa il calendario online gratis con calendario gennaio, calendario febbraio, aprile, maggio, giugno, luglio, agosto, settembre, ottobre, novembre e dicembre.",
    keywords: ["calendario online", "calendario on line", "calendario online gratis", "calendario gennaio", "calendario di gennaio", "calendario febbraio", "calendario di febbraio", "febbraio calendario", "calendario aprile", "calendario di aprile", "calendario maggio", "calendario di maggio", "maggio calendario", "calendario giugno", "calendario di giugno", "giugno calendario", "calendario luglio", "calendario di luglio", "luglio calendario", "calendario agosto", "calendario settembre", "calendario di settembre", "settembre calendario", "calendario ottobre", "calendario di ottobre", "ottobre calendario", "calendario novembre", "calendario di novembre", "novembre calendario", "calendario dicembre", "calendario di dicembre"],
    h1Title: "Calendario Online Gratis – Tutti i Mesi da Gennaio a Dicembre",
    faqs: itCalendarioOnlineGratisFaqs,
  },
  load: () => import("@/components/localized-tools/it/calendario-online-gratis"),
};
