import { comoCalcularElSalarioSemanalFaqs } from "@/components/localized-tools/es/como-calcular-el-salario-semanal/faq";

export const comoCalcularElSalarioSemanalTool = {
  slug: "como-calcular-el-salario-semanal",
  translationKey: "salario-semanal",
  title: "Calculadora de Salario Semanal",
  description: "Calcula tu salario semanal base, séptimo día (descanso pagado), percepciones extra y total semanal en México al instante.",
  isFree: true,
  seoConfig: {
    metaTitle: "Cómo Calcular el Salario Semanal | Séptimo Día MX",
    metaDescription: "Calcula tu salario semanal en México incluyendo descanso pagado (séptimo día) y percepciones adicionales. Resultado automático en español.",
    keywords: ["como calcular el salario semanal", "como se calcula el salario semanal"],
    h1Title: "Cómo Calcular el Salario Semanal y Descanso Pagado",
    faqs: comoCalcularElSalarioSemanalFaqs,
  },
  load: () => import("@/components/localized-tools/es/como-calcular-el-salario-semanal"),
};
