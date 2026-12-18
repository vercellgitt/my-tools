import { calcolaTfrNettoDaLordoFaqs } from "@/components/localized-tools/it/calcola-tfr-netto-da-lordo/faq";

export const itCalcolaTfrNettoDaLordo = {
  slug: "calcola-tfr-netto-da-lordo",
  translationKey: "tfr-severance-calculator-it",
  title: "Calcolatore TFR Netto e Lordo",
  description: "Calcola il TFR netto e lordo maturato, rivalutazione, anticipi e imposta sostitutiva in tempo reale senza pulsanti di calcolo.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcolatore TFR Netto e Lordo: Liquidazione Online",
    metaDescription: "Calcola il TFR netto da lordo, rivalutazione, anticipi e imposta sul trattamento di fine rapporto in tempo reale e senza pulsanti.",
    keywords: ["tfr come si calcola", "calcolo tfr netto", "calcola il tfr netto", "calcola tfr netto da lordo", "calcolare il tfr maturato", "calcolare netto tfr", "calcolare tfr da busta paga", "calcolare tfr maturato", "calcolare tfr mensile", "calcolatore tfr netto dal lordo", "calcolo busta paga tfr", "calcolo del tfr esempio"],
    h1Title: "Calcolatore TFR Netto e Lordo: Calcolo TFR Maturato e Liquidazione",
    faqs: calcolaTfrNettoDaLordoFaqs,
  },
  load: () => import("@/components/localized-tools/it/calcola-tfr-netto-da-lordo"),
};
