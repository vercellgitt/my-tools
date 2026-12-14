import { itMayaCalendarioFaqs } from "@/components/localized-tools/it/maya-calendario/faq";

export const itMayaCalendario = {
  slug: "maya-calendario",
  translationKey: "tools.itMayaCalendario",
  title: "Convertitore Maya Calendario Haab e Tzolkin",
  description: "Esplora maya calendario con calcolo indicativo di Tzolkin, Haab e Lungo Computo a partire da una data del calendario gregoriano.",
  isFree: true,
  seoConfig: {
    metaTitle: "Maya Calendario: Tzolkin, Haab e Conversione Date",
    metaDescription: "Calcola maya calendario con cicli Tzolkin e Haab, simboli tradizionali e confronto con le date del calendario moderno.",
    keywords: ["maya calendario", "calendario maya tzolkin", "calendario maya haab", "lungo computo maya"],
    h1Title: "Maya Calendario – Cicli Tzolkin, Haab e Conversione Date",
    faqs: itMayaCalendarioFaqs,
  },
  load: () => import("@/components/localized-tools/it/maya-calendario"),
};
