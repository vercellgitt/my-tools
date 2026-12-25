import { calculadoraSalarioDiarioFaqs } from "@/components/localized-tools/es/calculadora-de-salario-diario/faq";

export const calculadoraSalarioDiarioTool = {
  slug: "calculadora-de-salario-diario",
  translationKey: "salario-diario",
  title: "Calculadora de Salario Diario",
  description: "Calcula tu salario diario, ingreso por día laboral y tarifa por hora en México de forma automática sin botones ni recargas.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora de Salario Diario | Sueldo Diario México",
    metaDescription: "Calcula tu salario diario, ingreso por día hábil y tarifa por hora en México al instante. Sin botones, con validación en español y 100% automático.",
    keywords: ["calculadora de salario diario", "salario diario", "sueldo diario", "calcular sueldo diario", "calcular salario diario", "como calcular cuanto gano por dia", "como calcular el salario por dia", "como calcular el sueldo diario", "como calcular mi salario diario", "como calcular mi sueldo diario", "como calculo el salario diario", "como calculo el sueldo diario", "como calculo salario diario", "como saber cuanto gano al dia", "como saber cuanto gano por dia", "como saber mi salario diario", "como sacar el salario diario", "como sacar el sueldo diario", "como sacar mi salario diario", "como se calcula salario por dia", "como se saca el salario diario", "calculador de salario diario", "como calcular el salario diario si me pagan por semana"],
    h1Title: "Calculadora de Salario Diario en México",
    faqs: calculadoraSalarioDiarioFaqs,
  },
  load: () => import("@/components/localized-tools/es/calculadora-de-salario-diario"),
};
