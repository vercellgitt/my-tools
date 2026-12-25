import { calcularSueldoPorDiasTrabajadosFaqs } from "@/components/localized-tools/es/calcular-sueldo-por-dias-trabajados/faq";

export const calcularSueldoPorDiasTrabajadosTool = {
  slug: "calcular-sueldo-por-dias-trabajados",
  translationKey: "sueldo-dias",
  title: "Calculadora de Sueldo por Días Trabajados",
  description: "Calcula tu sueldo proporcional por días trabajados, descansos pagados, descuentos por faltas y rango de fechas en México.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcular Sueldo por Días Trabajados | Proporcional MX",
    metaDescription: "Calcula tu sueldo por días trabajados según fechas, días laborables, descansos pagados y faltas en México. Automático, claro y sin botones.",
    keywords: ["calcular sueldo por dias trabajados", "calcular sueldo por dia", "calculo sueldo por dia"],
    h1Title: "Calculadora de Sueldo por Días Trabajados en México",
    faqs: calcularSueldoPorDiasTrabajadosFaqs,
  },
  load: () => import("@/components/localized-tools/es/calcular-sueldo-por-dias-trabajados"),
};
