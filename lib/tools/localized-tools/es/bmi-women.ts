import { esBmiWomenFaqs } from "@/components/localized-tools/es/bmi-women/faq";

export const esBmiWomen = {
  slug: "calculadora-imc-mujer",
  translationKey: "bmi-women",
  title: "IMC para Mujeres",
  description: "Calcula tu IMC mujer gratis y al instante. Consulta la tabla de índice de masa corporal mujeres, tu peso ideal femenino y rango saludable según tu estatura y edad.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora de IMC Mujer Online – Índice de Masa Corporal Femenino",
    metaDescription: "Calcula tu IMC mujer gratis y al instante. Consulta la tabla de índice de masa corporal mujeres, tu peso ideal femenino y rango saludable según tu estatura y edad.",
    keywords: [
      "calcular imc mujer",
      "imc mujer",
      "índice de masa corporal mujeres",
      "sacar imc mujer",
      "calculadora de imc mujer",
      "calculadora de índice de masa corporal mujeres",
      "índice de masa corporal calculadora mujeres",
      "índice de masa corporal mujeres tabla",
      "imc en mujer",
      "imc mujer tabla",
      "índice masa corporal mujer",
      "calcular peso ideal mujer",
      "peso ideal mujer",
      "peso ideal en la mujer"
    ],
    h1Title: "Calculadora de IMC Mujer – Índice de Masa Corporal y Peso Ideal Femenino",
    faqs: esBmiWomenFaqs,
  },
  load: () => import("@/components/localized-tools/es/bmi-women"),
};
