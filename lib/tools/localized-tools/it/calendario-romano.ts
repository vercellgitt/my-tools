import { itCalendarioRomanoFaqs } from "@/components/localized-tools/it/calendario-romano/faq";

export const itCalendarioRomano = {
  slug: "calendario-romano",
  translationKey: "tools.itCalendarioRomano",
  title: "Convertitore Calendario Romano Antico",
  description: "Traduce le date moderne nel calendario romano con Calende, None e Idi, giorni mancanti alla ricorrenza e note storiche.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calendario Romano: Calende, None, Idi e Conversione Date",
    metaDescription: "Converti le date nel calendario romano con calcolo di Calende, None e Idi, giorni alla ricorrenza successiva e riferimenti storici.",
    keywords: ["calendario romano", "calende none idi", "data romana antica", "calendario giuliano romano"],
    h1Title: "Calendario Romano – Calende, None, Idi e Date Antiche",
    faqs: itCalendarioRomanoFaqs,
  },
  load: () => import("@/components/localized-tools/it/calendario-romano"),
};
