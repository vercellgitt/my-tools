import { itCalendarioWeekFaqs } from "@/components/localized-tools/it/calendario-week/faq";

export const itCalendarioWeek = {
  slug: "calendario-week",
  translationKey: "tools.itCalendarioWeek",
  title: "Calendario Settimanale e Numero Settimana",
  description: "Controlla calendario week e calendario settimanale ISO 8601 con date di inizio e fine settimana per organizzare progetti e turni.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calendario Week e Settimanale: Numeri Settimana ISO",
    metaDescription: "Consulta calendario week, calendario settimana, calendario settimanale, settimana calendario e calendario con settimane per pianificare l'anno.",
    keywords: ["calendario week", "calendario settimana", "calendario settimanale", "settimana calendario", "calendario con settimane"],
    h1Title: "Calendario Week – Calendario Settimanale e Numeri ISO",
    faqs: itCalendarioWeekFaqs,
  },
  load: () => import("@/components/localized-tools/it/calendario-week"),
};
