import { esCalorieDeficitFaqs } from "@/components/localized-tools/es/calorie-deficit/faq";

export const esCalorieDeficit = {
  slug: "calculadora-deficit-calorico",
  translationKey: "calorie-deficit",
  title: "Calculadora de Déficit Calórico",
  description: "Aprende cómo calcular déficit calórico de forma segura. Obtén tu tasa metabólica basal (BMR), gasto diario (TDEE) y calorías objetivo para perder grasa sin rebote.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora de Déficit Calórico Gratis – Cómo Calcular Déficit Calórico",
    metaDescription: "Aprende cómo calcular déficit calórico de forma segura. Obtén tu tasa metabólica basal (BMR), gasto diario (TDEE) y calorías objetivo para perder grasa sin rebote.",
    keywords: [
      "deficit calorico como calcular",
      "deficit calorico como calcularlo",
      "calculadora de deficit calorico",
      "calcular deficit calorico"
    ],
    h1Title: "Calculadora de Déficit Calórico – Cómo Calcular tu Déficit Diario Seguro",
    faqs: esCalorieDeficitFaqs,
  },
  load: () => import("@/components/localized-tools/es/calorie-deficit"),
};
