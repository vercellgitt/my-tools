import { esCalculadoraNominaFaqs } from "@/components/localized-tools/es/calculadora-de-nomina/faq";

export const esCalculadoraNomina = {
  slug: "calculadora-de-nomina",
  translationKey: "calculadora-de-nomina",
  title: "Calculadora de Nómina y Liquidación de Sueldo",
  description: "Usa nuestra calculadora de nómina y liquidación de sueldo online. Calcula salario bruto, neto, deducciones, baja por enfermedad común y costos patronales.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora de Nómina Online Gratis | Liquidación",
    metaDescription: "Usa nuestra calculadora de nómina y liquidación de sueldo online. Calcula salario bruto, neto, deducciones, baja por enfermedad común y costos patronales.",
    keywords: [
      "calculadora de nómina",
      "calculadora de sueldos",
      "calculadoras de nomina",
      "calcular nomina",
      "calcula nomina",
      "calcula la nomina",
      "calcula nomina neta",
      "calculadora nomina neto",
      "calculo nomina neta",
      "calcularnomina",
      "sueldo nomina",
      "liquidaciones de sueldo online gratis",
      "calcular liquidacion de sueldo",
      "simulador de liquidacion de sueldo",
      "simulador de liquidación de sueldos",
      "ejemplo de nomina con baja por enfermedad comun"
    ],
    h1Title: "Calculadora de Nómina y Liquidación de Sueldo Online",
    faqs: esCalculadoraNominaFaqs,
  },
  load: () => import("@/components/localized-tools/es/calculadora-de-nomina"),
};
