import { ptCalculadoraDePesoIdealFaqs } from "@/components/localized-tools/pt/calculadora-de-peso-ideal/faq";

export const ptCalculadoraDePesoIdeal = {
  slug: "calculadora-de-peso-ideal",
  title: "Calculadora de Peso Ideal por Altura – Como Saber Meu Peso Ideal",
  description: "Descubra como saber meu peso ideal com a calculadora de peso ideal por altura e sexo. Veja sua faixa saudável, diferença de peso e IMC correspondente.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora de Peso Ideal por Altura: Como Saber Meu Peso Ideal Online",
    metaDescription: "Descubra como saber meu peso ideal com a calculadora de peso ideal por altura e sexo. Veja sua faixa saudável, diferença de peso e IMC correspondente.",
    keywords: [
      "calcular peso ideal",
      "calculadora do peso ideal",
      "calculadora de peso ideal",
      "peso ideal por altura",
      "peso ideal para altura",
      "como saber meu peso ideal",
      "como saber o peso ideal",
      "meu peso ideal",
      "altura e peso ideal",
      "calcular imc peso ideal",
      "peso ideal pela altura",
      "como saber o meu peso ideal",
      "peso ideal idade altura",
      "tabela de peso ideal pela altura",
      "meu peso esta ideal",
      "meu peso ideal como saber"
    ],
    h1Title: "Calculadora de Peso Ideal por Altura e Idade: Descubra Seu Peso Saudável",
    faqs: ptCalculadoraDePesoIdealFaqs,
  },
  load: () => import("@/components/localized-tools/pt/calculadora-de-peso-ideal"),
};
