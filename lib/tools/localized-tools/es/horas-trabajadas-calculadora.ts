import { esHorasTrabajadasFaqs } from "@/components/localized-tools/es/horas-trabajadas-calculadora/faq";

export const esHorasTrabajadasToolDef = {
  slug: "horas-trabajadas-calculadora",
  translationKey: "horas-trabajadas-calculadora",
  title: "Calculadora de Horas Trabajadas y Horarios",
  description: "Registra turnos diarios con hora de entrada, salida y pausa para obtener horas netas, totales semanales y exceso de jornada.",
  isFree: true,
  seoConfig: {
    metaTitle: "Horas Trabajadas Calculadora – Control de Horarios",
    metaDescription: "Horas trabajadas calculadora automática para medir entrada, salida, descansos y horas extra semanales o mensuales sin botones.",
    keywords: [
      "calcular horarios de trabajo",
      "calcular hora laboral",
      "calcular hora trabajo",
      "horas trabajadas calculadora"
],
    h1Title: "Horas Trabajadas Calculadora – Control de Horarios y Turnos",
    faqs: esHorasTrabajadasFaqs,
  },
  load: () => import("@/components/localized-tools/es/horas-trabajadas-calculadora"),
};
