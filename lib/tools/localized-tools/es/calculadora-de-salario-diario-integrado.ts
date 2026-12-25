import { calculadoraSalarioDiarioIntegradoFaqs } from "@/components/localized-tools/es/calculadora-de-salario-diario-integrado/faq";

export const calculadoraSalarioDiarioIntegradoTool = {
  slug: "calculadora-de-salario-diario-integrado",
  translationKey: "salario-integrado",
  title: "Calculadora de Salario Diario Integrado",
  description: "Calcula tu salario diario integrado (SDI), factor de integración, SBC del IMSS y límite de 25 UMA en México de forma automática.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora de Salario Diario Integrado (SDI) | IMSS",
    metaDescription: "Calcula tu salario diario integrado, factor de integración y base de cotización IMSS con tope de 25 UMA en México. Resultado automático en español.",
    keywords: ["calculadora de salario diario integrado", "salario diario integrado", "como calculo el salario diario integrado", "calculo salario diario integrado", "como saber mi salario diario integrado", "como sacar el salario diario integrado", "como se saca el salario diario integrado", "como calcular salario integral", "factor de salario diario integrado", "imss salario diario integrado", "como saber mi salario diario en el imss", "calcula salario diario integrado", "calculador de salario diario integrado", "el finiquito se calcula con el salario diario integrado"],
    h1Title: "Calculadora de Salario Diario Integrado (SDI) e IMSS",
    faqs: calculadoraSalarioDiarioIntegradoFaqs,
  },
  load: () => import("@/components/localized-tools/es/calculadora-de-salario-diario-integrado"),
};
