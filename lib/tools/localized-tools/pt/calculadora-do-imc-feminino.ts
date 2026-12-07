import { ptCalculadoraDoImcFemininoFaqs } from "@/components/localized-tools/pt/calculadora-do-imc-feminino/faq";

export const ptCalculadoraDoImcFeminino = {
  slug: "calculadora-do-imc-feminino",
  title: "Calculadora de IMC Feminino – Calcular IMC Ideal para Mulher",
  description: "Calcule agora com a calculadora de IMC feminino gratuita. Descubra o IMC ideal para mulher, consulte a tabela IMC feminino e veja seu peso saudável.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora de IMC Feminino: Calcular IMC Ideal para Mulher Online",
    metaDescription: "Calcule agora com a calculadora de IMC feminino gratuita. Descubra o IMC ideal para mulher, consulte a tabela IMC feminino e veja seu peso saudável.",
    keywords: [
      "calcular imc feminino",
      "calculadora de imc feminino",
      "calculadora do imc feminino",
      "calculo do imc feminino",
      "como calcular imc feminino",
      "imc feminino",
      "imc mulher",
      "calculo imc mulher",
      "calculo do imc mulher",
      "imc da mulher",
      "imc para mulher",
      "imc calculadora mulher",
      "imc calcular mulher",
      "imc ideal mulher",
      "imc ideal para mulher",
      "tabela imc feminino",
      "imc tabela feminino",
      "imc feminino tabela",
      "imc tabela feminina"
    ],
    h1Title: "Calculadora de IMC Feminino: Calcular IMC Ideal e Tabela para Mulher",
    faqs: ptCalculadoraDoImcFemininoFaqs,
  },
  load: () => import("@/components/localized-tools/pt/calculadora-do-imc-feminino"),
};
