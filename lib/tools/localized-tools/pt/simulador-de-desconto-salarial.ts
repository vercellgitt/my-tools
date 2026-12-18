import { ptSimuladorDeDescontoSalarialFaqs } from "@/components/localized-tools/pt/simulador-de-desconto-salarial/faq";

export const ptSimuladorDeDescontoSalarial = {
  slug: "simulador-de-desconto-salarial",
  translationKey: "simulador-de-desconto-salarial",
  title: "Simulador de Desconto Salarial",
  description: "Simulador de desconto salarial completo. Calcule desconto de salário, INSS, IRRF, vale-transporte, faltas, atrasos e plano de saúde automaticamente.",
  isFree: true,
  seoConfig: {
    metaTitle: "Simulador de Desconto Salarial – INSS, IRRF e Mais",
    metaDescription: "Simulador de desconto salarial completo. Calcule desconto de salário, INSS, IRRF, vale-transporte, faltas, atrasos e plano de saúde automaticamente.",
    keywords: [
      "simulador de desconto salarial",
      "calculo desconto salario",
      "calculadora de desconto de salario",
      "calculadora desconto salarial",
      "calculadora inss e irrf",
      "desconto salario",
    ],
    h1Title: "Simulador de Desconto Salarial – Calcule INSS, IRRF e Descontos",
    faqs: ptSimuladorDeDescontoSalarialFaqs,
  },
  load: () => import("@/components/localized-tools/pt/simulador-de-desconto-salarial"),
};
