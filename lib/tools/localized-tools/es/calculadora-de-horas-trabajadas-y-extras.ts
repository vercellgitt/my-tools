import { esHorasTrabajadasFaqs } from "@/components/localized-tools/es/calculadora-de-horas-trabajadas-y-extras/faq";

export const esHorasTrabajadas = {
  slug: "calculadora-de-horas-trabajadas-y-extras",
  translationKey: "calculadora-de-horas-trabajadas-y-extras",
  title: "Calculadora de Horas Trabajadas y Horas Extras",
  description: "Calculadora horas trabajadas y cálculo de horas extras online. Calcula salario por hora, pago nocturno, fines de semana, feriados y registro mensual.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora Horas Trabajadas y Valor Hora Extra",
    metaDescription: "Calculadora horas trabajadas y cálculo de horas extras online. Calcula salario por hora, pago nocturno, fines de semana, feriados y registro mensual.",
    keywords: [
      "calculadora horas trabajadas",
      "calcular horarios de trabajo",
      "calcular salario por hora",
      "calculo de horas extras",
      "calcular valor hora extra",
      "calculo del salario por hora",
      "hora extra como se paga"
    ],
    h1Title: "Calculadora de Horas Trabajadas y Cálculo de Horas Extras",
    faqs: esHorasTrabajadasFaqs,
  },
  load: () => import("@/components/localized-tools/es/calculadora-de-horas-trabajadas-y-extras"),
};
