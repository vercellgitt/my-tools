import { ptCalculadoraSalarioHoristaFaqs } from "@/components/localized-tools/pt/calculadora-salario-horista/faq";

export const ptCalculadoraSalarioHorista = {
  slug: "calculadora-salario-horista",
  translationKey: "calculadora-salario-horista",
  title: "Calculadora Salário Horista",
  description: "Use a calculadora salário horista para apurar salário base, dsr horista separado, INSS, FGTS e valor líquido mensal com precisão e sem cadastro.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora Salário Horista – DSR Horista e Líquido CLT",
    metaDescription: "Use a calculadora salário horista para apurar salário base, dsr horista separado, INSS, FGTS e valor líquido mensal com precisão e sem cadastro.",
    keywords: [
      "calculadora salario horista",
      "dsr horista",
      "calculadora horista",
      "calculadora salário horista"
    ],
    h1Title: "Calculadora Salário Horista – DSR Horista e Descontos CLT",
    faqs: ptCalculadoraSalarioHoristaFaqs,
  },
  load: () => import("@/components/localized-tools/pt/calculadora-salario-horista"),
};
