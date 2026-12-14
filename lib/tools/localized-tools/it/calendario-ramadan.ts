import { itCalendarioRamadanFaqs } from "@/components/localized-tools/it/calendario-ramadan/faq";

export const itCalendarioRamadan = {
  slug: "calendario-ramadan",
  translationKey: "tools.itCalendarioRamadan",
  title: "Calendario Ramadan e Giorni del Mese Lunare",
  description: "Consulta calendario ramadan con struttura dei 30 giorni lunari, promemoria per suhoor e iftar e confronto con il calendario gregoriano.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calendario Ramadan: Giorni, Orari Suhoor e Iftar",
    metaDescription: "Organizza il calendario ramadan con elenco dei 30 giorni, orari indicativi di suhoor e iftar e calcolo dei giorni rimanenti.",
    keywords: ["calendario ramadan", "mesi islamici ramadan", "orari ramadan suhoor iftar", "fine ramadan eid"],
    h1Title: "Calendario Ramadan – 30 Giorni, Suhoor e Iftar",
    faqs: itCalendarioRamadanFaqs,
  },
  load: () => import("@/components/localized-tools/it/calendario-ramadan"),
};
