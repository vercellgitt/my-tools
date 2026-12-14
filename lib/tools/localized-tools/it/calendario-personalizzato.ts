import { itCalendarioPersonalizzatoFaqs } from "@/components/localized-tools/it/calendario-personalizzato/faq";

export const itCalendarioPersonalizzato = {
  slug: "calendario-personalizzato",
  translationKey: "tools.itCalendarioPersonalizzato",
  title: "Calendario Personalizzato e Compleanni",
  description: "Crea calendario personalizzato, calendari personalizzati, calendario foto, calendario con foto, foto calendario e calendario compleanni con promemoria.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calendario Personalizzato: Foto e Calendario Compleanni",
    metaDescription: "Crea calendario personalizzato, calendari personalizzati, calendario foto, calendario con foto, foto calendario e calendario compleanni gratuito.",
    keywords: ["calendario personalizzato", "calendari personalizzati", "calendario foto", "calendario con foto", "foto calendario", "calendario compleanni"],
    h1Title: "Calendario Personalizzato – Foto e Calendario Compleanni",
    faqs: itCalendarioPersonalizzatoFaqs,
  },
  load: () => import("@/components/localized-tools/it/calendario-personalizzato"),
};
