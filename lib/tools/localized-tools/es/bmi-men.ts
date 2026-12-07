import { esBmiMenFaqs } from "@/components/localized-tools/es/bmi-men/faq";

export const esBmiMen = {
  slug: "calculadora-imc-hombre",
  translationKey: "bmi-men",
  title: "IMC para Hombres",
  description: "Herramienta gratuita para calcular IMC hombre al instante. Revisa la tabla IMC hombre, tu índice de masa corporal masculino y el peso ideal según tu altura.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora de IMC Hombre Gratis – Índice de Masa Corporal Masculino",
    metaDescription: "Herramienta gratuita para calcular IMC hombre al instante. Revisa la tabla IMC hombre, tu índice de masa corporal masculino y el peso ideal según tu altura.",
    keywords: [
      "calcular imc hombre",
      "imc hombre",
      "calculadora imc hombre",
      "índice masa corporal hombre",
      "índice de masa corporal masculino",
      "sacar imc hombre",
      "calcular índice de masa corporal hombre",
      "imc calculadora hombre",
      "tabla imc hombre",
      "tabla indice masa corporal hombre",
      "peso ideal hombres",
      "hombre peso ideal"
    ],
    h1Title: "Calculadora de IMC Hombre – Índice de Masa Corporal y Peso Ideal Masculino",
    faqs: esBmiMenFaqs,
  },
  load: () => import("@/components/localized-tools/es/bmi-men"),
};
