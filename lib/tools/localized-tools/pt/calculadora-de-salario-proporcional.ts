import { ptCalculadoraDeSalarioProporcionalFaqs } from "@/components/localized-tools/pt/calculadora-de-salario-proporcional/faq";

export const ptCalculadoraDeSalarioProporcional = {
  slug: "calculadora-de-salario-proporcional",
  translationKey: "calculadora-de-salario-proporcional",
  title: "Calculadora de Salário Proporcional",
  description: "Calculadora de salário proporcional aos dias trabalhados. Calcule valor bruto e líquido com faltas e mês comercial de 30 dias automaticamente.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora de Salário Proporcional – Dias Trabalhados",
    metaDescription: "Calculadora de salário proporcional aos dias trabalhados. Calcule valor bruto e líquido com faltas e mês comercial de 30 dias automaticamente.",
    keywords: [
      "calculadora de salário proporcional",
      "calculadora dias trabalhados",
      "calcular salário proporcional",
      "calculadora salario por dias trabalhados",
    ],
    h1Title: "Calculadora de Salário Proporcional aos Dias Trabalhados",
    faqs: ptCalculadoraDeSalarioProporcionalFaqs,
  },
  load: () => import("@/components/localized-tools/pt/calculadora-de-salario-proporcional"),
};
