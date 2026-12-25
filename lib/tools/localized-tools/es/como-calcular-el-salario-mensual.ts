import { comoCalcularElSalarioMensualFaqs } from "@/components/localized-tools/es/como-calcular-el-salario-mensual/faq";

export const comoCalcularElSalarioMensualTool = {
  slug: "como-calcular-el-salario-mensual",
  translationKey: "salario-mensual",
  title: "Calculadora de Salario Mensual",
  description: "Convierte tu pago diario, semanal o quincenal en salario mensual, anual, base 30 días y promedio anual de forma automática.",
  isFree: true,
  seoConfig: {
    metaTitle: "Cómo Calcular el Salario Mensual | Sueldo Mensual MX",
    metaDescription: "Descubre cómo calcular el salario mensual en México desde pago diario, semanal o quincenal. Incluye base 30 días, anual y promedio anual.",
    keywords: ["como calcular el salario mensual", "como calcular mi salario mensual si me pagan por semana", "como calcular mi salario mensual", "como se calcula el salario mensual", "como se calcula el sueldo mensual", "como calcular mi sueldo mensual", "calcula salario mensual", "calcula sueldo mensual"],
    h1Title: "Cómo Calcular el Salario Mensual en México",
    faqs: comoCalcularElSalarioMensualFaqs,
  },
  load: () => import("@/components/localized-tools/es/como-calcular-el-salario-mensual"),
};
