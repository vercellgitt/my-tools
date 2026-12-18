import { ptCalculadoraSalarioLiquidoFaqs } from "@/components/localized-tools/pt/calculadora-salario-liquido/faq";

export const ptCalculadoraSalarioLiquido = {
  slug: "calculadora-salario-liquido",
  translationKey: "calculadora-salario-liquido",
  title: "Calculadora de Salário Líquido",
  description: "Calculadora de salário líquido 2026 grátis. Calcule automaticamente seu salário líquido CLT com descontos de INSS, IRRF, dependentes e benefícios em reais.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora de Salário Líquido 2026 – INSS e IRRF",
    metaDescription: "Calculadora de salário líquido 2026 grátis. Calcule automaticamente seu salário líquido CLT com descontos de INSS, IRRF, dependentes e benefícios em reais.",
    keywords: [
      "calculadora salario liquido",
      "calculadora de salario",
      "salario liquido",
      "calculo de salario liquido",
      "simulador salario liquido",
      "salário bruto",
      "calcular o salário liquido",
      "calculo exato salario liquido",
    ],
    h1Title: "Calculadora de Salário Líquido – Cálculo Exato CLT 2026",
    faqs: ptCalculadoraSalarioLiquidoFaqs,
  },
  load: () => import("@/components/localized-tools/pt/calculadora-salario-liquido"),
};
