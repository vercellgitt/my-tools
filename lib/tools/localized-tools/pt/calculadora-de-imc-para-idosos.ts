import { ptCalculadoraDeImcParaIdososFaqs } from "@/components/localized-tools/pt/calculadora-de-imc-para-idosos/faq";

export const ptCalculadoraDeImcParaIdosos = {
  slug: "calculadora-de-imc-para-idosos",
  title: "Calculadora de IMC para Idosos – Faixa Ideal e Classificação Sênior",
  description: "Calcule o IMC idoso com referência específica para terceira idade (Lipschitz/OPAS). Descubra o IMC ideal, faixa de normalidade e orientações educativas.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora de IMC para Idosos: Faixa Ideal e Classificação Sênior",
    metaDescription: "Calcule o IMC idoso com referência específica para terceira idade (Lipschitz/OPAS). Descubra o IMC ideal, faixa de normalidade e orientações educativas.",
    keywords: [
      "imc idoso",
      "imc ideal",
      "imc normalidade",
      "faixa do imc",
      "faixa imc",
      "imc valor",
      "valor de imc",
      "classificação imc",
      "imc classificação",
      "imc sobrepeso",
      "imc obesidade",
      "imc obesos"
    ],
    h1Title: "Calculadora de IMC para Idosos: Faixa de Normalidade e Peso Saudável",
    faqs: ptCalculadoraDeImcParaIdososFaqs,
  },
  load: () => import("@/components/localized-tools/pt/calculadora-de-imc-para-idosos"),
};
