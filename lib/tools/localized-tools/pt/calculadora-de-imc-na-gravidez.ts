import { ptCalculadoraDeImcNaGravidezFaqs } from "@/components/localized-tools/pt/calculadora-de-imc-na-gravidez/faq";

export const ptCalculadoraDeImcNaGravidez = {
  slug: "calculadora-de-imc-na-gravidez",
  title: "Calculadora de IMC na Gravidez – Ganho de Peso Recomendado Gestante",
  description: "Acompanhe o IMC gestante e o ganho de peso recomendado por trimestre e semanas segundo diretrizes IOM. Ferramenta educativa para gestação única ou gemelar.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora de IMC na Gravidez: Ganho de Peso Ideal para Gestante",
    metaDescription: "Acompanhe o IMC gestante e o ganho de peso recomendado por trimestre e semanas segundo diretrizes IOM. Ferramenta educativa para gestação única ou gemelar.",
    keywords: [
      "imc gestante",
      "calculadora de imc na gravidez",
      "ganho de peso na gravidez",
      "imc pré gestacional",
      "peso ideal gestante",
      "tabela ganho de peso gravidez",
      "calcular imc gestante",
      "imc gravidez semanas",
      "acompanhamento peso gestação",
      "imc gestação gemelar"
    ],
    h1Title: "Calculadora de IMC na Gravidez: Acompanhamento de Peso para Gestante",
    faqs: ptCalculadoraDeImcNaGravidezFaqs,
  },
  load: () => import("@/components/localized-tools/pt/calculadora-de-imc-na-gravidez"),
};
