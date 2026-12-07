import { esBodyFatFaqs } from "@/components/localized-tools/es/body-fat/faq";

export const esBodyFat = {
  slug: "calculadora-porcentaje-grasa-corporal",
  translationKey: "body-fat",
  title: "Calculadora de Grasa Corporal",
  description: "Calcula tu porcentaje de grasa corporal estimado con el método científico de circunferencias (U.S. Navy). Conoce tu masa grasa, masa magra y rango saludable.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora de Grasa Corporal Online – Calcular Porcentaje de Grasa",
    metaDescription: "Calcula tu porcentaje de grasa corporal estimado con el método científico de circunferencias (U.S. Navy). Conoce tu masa grasa, masa magra y rango saludable.",
    keywords: [
      "calculadora de grasa corporal",
      "calcular grasa corporal",
      "indice de grasa corporal",
      "calculador de porcentaje de grasa corporal",
      "calculadora de índice de grasa corporal",
      "porcentaje de grasas",
      "indicador de grasa corporal",
      "calcular indice de grasa corporal"
    ],
    h1Title: "Calculadora de Porcentaje de Grasa Corporal – Índice y Masa Grasa Estimada",
    faqs: esBodyFatFaqs,
  },
  load: () => import("@/components/localized-tools/es/body-fat"),
};
