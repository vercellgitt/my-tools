import { calcularSalarioMensualNetoFaqs } from "@/components/localized-tools/es/calcular-salario-mensual-neto/faq";

export const calcularSalarioMensualNetoTool = {
  slug: "calcular-salario-mensual-neto",
  translationKey: "salario-neto",
  title: "Calculadora de Salario Mensual Neto",
  description: "Calcula tu salario mensual neto estimado tras ISR e IMSS en México, con desglose bruto a neto y neto a bruto automático.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcular Salario Mensual Neto | ISR e IMSS México",
    metaDescription: "Calcula tu salario mensual neto estimado con desglose de ISR, IMSS, subsidio y conversión bruto a neto en México. Automático y sin recargas.",
    keywords: ["calcular salario mensual neto", "calcular sueldo mensual neto"],
    h1Title: "Calculadora de Salario Mensual Neto (ISR e IMSS)",
    faqs: calcularSalarioMensualNetoFaqs,
  },
  load: () => import("@/components/localized-tools/es/calcular-salario-mensual-neto"),
};
