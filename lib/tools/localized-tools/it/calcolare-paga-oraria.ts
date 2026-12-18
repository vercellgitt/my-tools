import { calcolarePagaOrariaFaqs } from "@/components/localized-tools/it/calcolare-paga-oraria/faq";

export const itCalcolarePagaOraria = {
  slug: "calcolare-paga-oraria",
  translationKey: "hourly-rate-calculator-it",
  title: "Calcolatore Paga Oraria",
  description: "Calcola subito paga oraria lorda e netta, retribuzione giornaliera, settimanale, mensile e annuale in tempo reale senza pulsanti.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcolatore Paga Oraria: Lorda e Netta Online",
    metaDescription: "Calcola paga oraria lorda e netta a partire da stipendio mensile o annuale, ore settimanali e mensilità con aggiornamento istantaneo.",
    keywords: ["calcolare paga oraria", "calcolatore paga oraria netta"],
    h1Title: "Calcolatore Paga Oraria: Paga Oraria Lorda e Netta da Stipendio",
    faqs: calcolarePagaOrariaFaqs,
  },
  load: () => import("@/components/localized-tools/it/calcolare-paga-oraria"),
};
