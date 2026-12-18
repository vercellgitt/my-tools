import { calcolatoreStipendioFaqs } from "@/components/localized-tools/it/calcolatore-stipendio/faq";

export const itCalcolatoreStipendio = {
  slug: "calcolatore-stipendio",
  translationKey: "gross-net-salary-calculator-it",
  title: "Calcolatore Stipendio Netto e Lordo",
  description: "Calcola subito stipendio netto, RAL annuale e lordo mensile in Italia. Simula IRPEF, contributi INPS, addizionali e mensilità senza pulsanti.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcolatore Stipendio Netto e Lordo: RAL e Netto Online",
    metaDescription: "Calcola stipendio netto e lordo da RAL in Italia in tempo reale. Stima IRPEF, INPS, addizionali e mensilità gratis senza registrazione.",
    keywords: ["calcolo stipendio netto", "calcolatore stipendio", "calcolo stipendio", "calcola stipendio netto", "da lordo a netto", "calcolo ral netto", "calcolatore stipendio netto", "calcolo netto da lordo", "calcolo lordo netto", "calcolo stipendio lordo", "calcolo ral online", "calcolo ral"],
    h1Title: "Calcolatore Stipendio Netto e Lordo: Calcola RAL e Netto Online",
    faqs: calcolatoreStipendioFaqs,
  },
  load: () => import("@/components/localized-tools/it/calcolatore-stipendio"),
};
