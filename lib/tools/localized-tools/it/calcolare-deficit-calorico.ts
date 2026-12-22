import { calcolatoreDeficitCaloricoFaqs } from "@/components/localized-tools/it/calcolare-deficit-calorico/faq";

export const calcolatoreDeficitCalorico = {
  slug: "calcolare-deficit-calorico",
  translationKey: "calorie-deficit-calculator",
  title: "Calcolatore Deficit Calorico",
  description: "Calcolatore deficit calorico automatico con formula Mifflin-St Jeor. Calcola BMR, TDEE, fabbisogno giornaliero e tempi stimati.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcolatore Deficit Calorico: BMR, TDEE e Dieta Gratis",
    metaDescription: "Calcolatore deficit calorico automatico con formula Mifflin-St Jeor. Calcola BMR, TDEE, fabbisogno giornaliero e tempi stimati.",
    keywords: [
      'calcolare deficit calorico',
      'deficit calorico',
      'calcolo bmr',
      'calcolo tdee',
      'fabbisogno calorico giornaliero',
      'calorie per dimagrire',
      'formula mifflin st jeor',
      'mantenimento calorico',
      'dieta deficit calorico',
      'stima perdita peso'
    ],
    h1Title: "Calcolatore Deficit Calorico, BMR e TDEE Giornaliero",
    faqs: calcolatoreDeficitCaloricoFaqs,
  },
  load: () => import("@/components/localized-tools/it/calcolare-deficit-calorico"),
};
