import { esBmiCalculatorFaqs } from "@/components/localized-tools/es/bmi-calculator/faq";

export const esBmiCalculator = {
  slug: "calculadora-indice-masa-corporal",
  translationKey: "bmi-calculator",
  title: "Calculadora de IMC",
  description: "Usa nuestra calculadora de IMC online gratis para calcular tu índice de masa corporal al instante. Descubre tu peso saludable, clasificación OMS y recomendaciones.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora de IMC Online Gratis – Calcular Índice de Masa Corporal",
    metaDescription: "Usa nuestra calculadora de IMC online gratis para calcular tu índice de masa corporal al instante. Descubre tu peso saludable, clasificación OMS y recomendaciones.",
    keywords: [
      "imc calculadora",
      "imc calcular",
      "calculadora imc",
      "calcular imc",
      "calcule su imc",
      "calculadora de imc",
      "calculadora de índice de masa corporal",
      "cálculo de imc",
      "calculo del imc",
      "calcular el imc",
      "imc online",
      "imc calc",
      "calcular mi imc",
      "calcula tu imc",
      "sacar imc",
      "calcular bmi",
      "calculo bmi",
      "calcular índice de masa corporal",
      "índice de masa corporal",
      "masa corporal imc"
    ],
    h1Title: "Calculadora de IMC – Calcular Índice de Masa Corporal Online",
    faqs: esBmiCalculatorFaqs,
  },
  load: () => import("@/components/localized-tools/es/bmi-calculator"),
};
