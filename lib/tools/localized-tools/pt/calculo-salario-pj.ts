import { ptCalculoSalarioPjFaqs } from "@/components/localized-tools/pt/calculo-salario-pj/faq";

export const ptCalculoSalarioPj = {
  slug: "calculo-salario-pj",
  translationKey: "calculo-salario-pj",
  title: "Cálculo Salário PJ x CLT",
  description: "Faça o cálculo salário PJ x CLT online. Compare impostos, Simples Nacional, MEI, FGTS, 13º, férias e descubra qual compensa mais para você.",
  isFree: true,
  seoConfig: {
    metaTitle: "Cálculo Salário PJ x CLT – Comparador 2026 Completo",
    metaDescription: "Faça o cálculo salário PJ x CLT online. Compare impostos, Simples Nacional, MEI, FGTS, 13º, férias e descubra qual compensa mais para você.",
    keywords: [
      "calculo salario pj",
      "calculo salario clt",
      "calculadora salário pj",
      "pj x clt",
      "simples nacional",
    ],
    h1Title: "Cálculo Salário PJ x CLT – Qual Regime Compensa Mais?",
    faqs: ptCalculoSalarioPjFaqs,
  },
  load: () => import("@/components/localized-tools/pt/calculo-salario-pj"),
};
