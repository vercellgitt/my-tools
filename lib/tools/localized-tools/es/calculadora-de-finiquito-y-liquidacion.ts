import { esFiniquitoLiquidacionFaqs } from "@/components/localized-tools/es/calculadora-de-finiquito-y-liquidacion/faq";

export const esFiniquitoLiquidacion = {
  slug: "calculadora-de-finiquito-y-liquidacion",
  translationKey: "calculadora-de-finiquito-y-liquidacion",
  title: "Calculadora de Finiquito y Liquidación",
  description: "Realiza tu cálculo finiquito y liquidación de prestaciones sociales gratis. Incluye vacaciones no disfrutadas, aguinaldo proporcional e indemnización.",
  isFree: true,
  seoConfig: {
    metaTitle: "Cálculo Finiquito y Liquidación de Sueldo Online",
    metaDescription: "Realiza tu cálculo finiquito y liquidación de prestaciones sociales gratis. Incluye vacaciones no disfrutadas, aguinaldo proporcional e indemnización.",
    keywords: [
      "calculo finiquito",
      "calcular liquidacion de sueldo",
      "simulador de liquidacion de sueldo",
      "simulador de liquidación de sueldos",
      "liquidaciones de prestaciones sociales"
    ],
    h1Title: "Calculadora de Cálculo Finiquito y Liquidación Laboral",
    faqs: esFiniquitoLiquidacionFaqs,
  },
  load: () => import("@/components/localized-tools/es/calculadora-de-finiquito-y-liquidacion"),
};
