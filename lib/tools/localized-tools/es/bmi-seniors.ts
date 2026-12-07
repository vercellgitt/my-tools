import { esBmiSeniorsFaqs } from "@/components/localized-tools/es/bmi-seniors/faq";

export const esBmiSeniors = {
  slug: "indice-masa-corporal-adulto-mayor",
  translationKey: "bmi-seniors",
  title: "IMC para Adultos Mayores",
  description: "Calcula el IMC adulto mayor de 60 y 65 años. Descubre los valores normales de índice de masa corporal en la tercera edad, rango protector y recomendaciones geriátricas.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora IMC Adulto Mayor – Índice de Masa Corporal Normal en Mayores",
    metaDescription: "Calcula el IMC adulto mayor de 60 y 65 años. Descubre los valores normales de índice de masa corporal en la tercera edad, rango protector y recomendaciones geriátricas.",
    keywords: [
      "imc adulto mayor",
      "índice de masa corporal adulto mayor",
      "calculadora imc adultos",
      "imc adulto",
      "imc calculadora adulto",
      "calculador de imc adultos",
      "imc valores normales",
      "imc normal",
      "índice de masa corporal normal"
    ],
    h1Title: "Calculadora de IMC Adulto Mayor – Índice de Masa Corporal y Valores Normales",
    faqs: esBmiSeniorsFaqs,
  },
  load: () => import("@/components/localized-tools/es/bmi-seniors"),
};
