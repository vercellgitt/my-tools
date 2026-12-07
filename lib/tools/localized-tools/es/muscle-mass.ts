import { esMuscleMassFaqs } from "@/components/localized-tools/es/muscle-mass/faq";

export const esMuscleMass = {
  slug: "calculadora-masa-muscular",
  translationKey: "muscle-mass",
  title: "Calculadora de Masa Muscular",
  description: "Calcula tu masa corporal magra y masa muscular estimada a partir de tu peso y porcentaje de grasa. Evalúa tu composición corporal de forma rápida y gratuita.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora de Masa Muscular y Masa Corporal Magra – Calcular Online",
    metaDescription: "Calcula tu masa corporal magra y masa muscular estimada a partir de tu peso y porcentaje de grasa. Evalúa tu composición corporal de forma rápida y gratuita.",
    keywords: [
      "indice de masa muscular",
      "calcular masa muscular",
      "masa muscular calcular",
      "calculadora masa muscular",
      "calculadora de masa corporal",
      "masa corporal magra",
      "masa magra corporal",
      "calcular masa corporal"
    ],
    h1Title: "Calculadora de Masa Muscular – Calcular Masa Corporal Magra Estimada",
    faqs: esMuscleMassFaqs,
  },
  load: () => import("@/components/localized-tools/es/muscle-mass"),
};
