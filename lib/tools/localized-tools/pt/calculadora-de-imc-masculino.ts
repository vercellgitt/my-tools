import { ptCalculadoraDeImcMasculinoFaqs } from "@/components/localized-tools/pt/calculadora-de-imc-masculino/faq";

export const ptCalculadoraDeImcMasculino = {
  slug: "calculadora-de-imc-masculino",
  title: "Calculadora de IMC Masculino – Calcular IMC para Homem Online",
  description: "Use a calculadora de IMC masculino online para calcular IMC homem, consultar a tabela IMC masculino e descobrir seu peso ideal saudável com precisão.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora de IMC Masculino: Calcular IMC e Tabela para Homem",
    metaDescription: "Use a calculadora de IMC masculino online para calcular IMC homem, consultar a tabela IMC masculino e descobrir seu peso ideal saudável com precisão.",
    keywords: [
      "calcular imc masculino",
      "calculadora de imc homem",
      "calcular imc homem",
      "calculo imc homem",
      "calculo do imc homem",
      "calculo do imc para homens",
      "calculo imc para homens",
      "imc masculino",
      "imc homem",
      "imc para homem",
      "imc calculadora homem",
      "imc masculino tabela",
      "imc tabela masculina",
      "tabela imc masculino"
    ],
    h1Title: "Calculadora de IMC Masculino: Calcular IMC Ideal e Tabela para Homem",
    faqs: ptCalculadoraDeImcMasculinoFaqs,
  },
  load: () => import("@/components/localized-tools/pt/calculadora-de-imc-masculino"),
};
