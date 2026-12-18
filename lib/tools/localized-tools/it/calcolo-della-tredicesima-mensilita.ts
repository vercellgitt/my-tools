import { calcoloDellaTredicesimaMensilitaFaqs } from "@/components/localized-tools/it/calcolo-della-tredicesima-mensilita/faq";

export const itCalcoloDellaTredicesimaMensilita = {
  slug: "calcolo-della-tredicesima-mensilita",
  translationKey: "thirteenth-month-bonus-calculator-it",
  title: "Calcolatore Tredicesima",
  description: "Calcola la tredicesima mensilità lorda e netta stimata in base ai mesi lavorati, retribuzione mensile, contributi e trattenute senza pulsanti.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcolatore Tredicesima: Mensilità Netta e Lorda",
    metaDescription: "Calcola la tredicesima mensilità lorda e netta in base ai mesi lavorati, retribuzione mensile e trattenute fiscali in tempo reale.",
    keywords: ["calcolo della tredicesima mensilita"],
    h1Title: "Calcolatore Tredicesima: Calcolo della Tredicesima Mensilità Netta e Lorda",
    faqs: calcoloDellaTredicesimaMensilitaFaqs,
  },
  load: () => import("@/components/localized-tools/it/calcolo-della-tredicesima-mensilita"),
};
