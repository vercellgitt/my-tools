import { ptHorasExtrasCalculadoraOnlineFaqs } from "@/components/localized-tools/pt/horas-extras-calculadora-online/faq";

export const ptHorasExtrasCalculadoraOnline = {
  slug: "horas-extras-calculadora-online",
  translationKey: "horas-extras-calculadora-online",
  title: "Horas Extras Calculadora Online",
  description: "Calcule horas extras 50% e 100% com nossa horas extras calculadora online. Veja o salário líquido com hora extra já com INSS e IRRF conforme regras CLT.",
  isFree: true,
  seoConfig: {
    metaTitle: "Horas Extras Calculadora Online – Salário Líquido e 50/100%",
    metaDescription: "Calcule horas extras 50% e 100% com nossa horas extras calculadora online. Veja o salário líquido com hora extra já com INSS e IRRF conforme regras CLT.",
    keywords: [
      "horas extras calculadora online",
      "calculadora de salario liquido com hora extra",
      "calculadora salario com hora extra",
      "calculadora salario liquido com hora extra",
      "calcular salário com hora extra",
      "calculo de salario com hora extra",
      "calculo de salario liquido com hora extra"
    ],
    h1Title: "Horas Extras Calculadora Online – Salário Líquido com Hora Extra",
    faqs: ptHorasExtrasCalculadoraOnlineFaqs,
  },
  load: () => import("@/components/localized-tools/pt/horas-extras-calculadora-online"),
};
