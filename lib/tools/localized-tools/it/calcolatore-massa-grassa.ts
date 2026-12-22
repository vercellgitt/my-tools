import { calcolatoreMassaGrassaFaqs } from "@/components/localized-tools/it/calcolatore-massa-grassa/faq";

export const calcolatoreMassaGrassa = {
  slug: "calcolatore-massa-grassa",
  translationKey: "body-fat-calculator",
  title: "Calcolatore Massa Grassa",
  description: "Calcolatore massa grassa automatico con metodo US Navy e Deurenberg. Stima percentuale grasso corporeo, massa magra e BMI gratis.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcolatore Massa Grassa: Metodo US Navy e Deurenberg",
    metaDescription: "Calcolatore massa grassa automatico con metodo US Navy e Deurenberg. Stima percentuale grasso corporeo, massa magra e BMI gratis.",
    keywords: [
      'calcolo massa grassa',
      'calcolare massa grassa',
      'calcola la massa grassa',
      'calcolatore di massa grassa',
      'calcolo della massa grassa',
      'calcolo di massa grassa',
      'calcolo massa corporea',
      'calcola la massa corporea',
      'calcolo della massa corporea',
      'massa grassa uomo',
      'massa grassa donna',
      'massa magra calcolo'
    ],
    h1Title: "Calcolatore Massa Grassa Corporea (US Navy & Deurenberg)",
    faqs: calcolatoreMassaGrassaFaqs,
  },
  load: () => import("@/components/localized-tools/it/calcolatore-massa-grassa"),
};
