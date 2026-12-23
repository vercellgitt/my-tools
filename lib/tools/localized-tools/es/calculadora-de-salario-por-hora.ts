import { esSalarioPorHoraFaqs } from "@/components/localized-tools/es/calculadora-de-salario-por-hora/faq";

export const esSalarioPorHoraToolDef = {
  slug: "calculadora-de-salario-por-hora",
  translationKey: "calculadora-de-salario-por-hora",
  title: "Calculadora de Salario por Hora",
  description: "Calcula tu sueldo por hora, tarifa diaria, semanal, mensual y anual de forma automática y gratuita con soporte para 12 o 14 pagas.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora de Salario por Hora – Sueldo Exacto Online",
    metaDescription: "Calculadora de salario por hora gratis y automática. Convierte sueldo mensual, anual o semanal en tarifa por hora, diaria y anual sin botones.",
    keywords: [
      "Calcular salario por hora",
      "calculadora de sueldo por hora",
      "calculadora de salario por hora",
      "calculadora sueldo por hora",
      "calculo de sueldo por hora",
      "calculo del salario por hora"
],
    h1Title: "Calculadora de Salario por Hora – Calcular Sueldo por Hora Online",
    faqs: esSalarioPorHoraFaqs,
  },
  load: () => import("@/components/localized-tools/es/calculadora-de-salario-por-hora"),
};
