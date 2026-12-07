import { esIdealWeightFaqs } from "@/components/localized-tools/es/ideal-weight/faq";

export const esIdealWeight = {
  slug: "calculadora-peso-ideal",
  translationKey: "ideal-weight",
  title: "Calculadora de Peso Ideal",
  description: "Descubre cuál es tu peso ideal según tu estatura y sexo con nuestra calculadora de peso ideal online. Obtén tu rango saludable, diferencia de peso e IMC objetivo.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora de Peso Ideal por Altura y Sexo – ¿Cuánto Debo Pesar?",
    metaDescription: "Descubre cuál es tu peso ideal según tu estatura y sexo con nuestra calculadora de peso ideal online. Obtén tu rango saludable, diferencia de peso e IMC objetivo.",
    keywords: [
      "calcular peso ideal",
      "calculadora de peso ideal",
      "peso ideal por altura",
      "peso ideal segun altura",
      "peso ideal segun estatura",
      "peso ideal por estatura",
      "peso ideal para la altura",
      "calcular peso ideal mujer",
      "sacar el peso ideal",
      "mi peso ideal",
      "cuál es mi peso ideal",
      "según mi altura cuanto debo pesar",
      "peso y altura ideal",
      "peso segun altura",
      "peso segun estatura",
      "formula de peso ideal"
    ],
    h1Title: "Calculadora de Peso Ideal por Altura – Descubre Cuánto Debes Pesar",
    faqs: esIdealWeightFaqs,
  },
  load: () => import("@/components/localized-tools/es/ideal-weight"),
};
