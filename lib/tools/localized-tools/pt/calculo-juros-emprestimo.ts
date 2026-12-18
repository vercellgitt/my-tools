import { ptCalculoJurosEmprestimoFaqs } from "@/components/localized-tools/pt/calculo-juros-emprestimo/faq";

export const ptCalculoJurosEmprestimo = {
  slug: "calculo-juros-emprestimo",
  translationKey: "calculo-juros-emprestimo",
  title: "Cálculo de Juros de Empréstimo",
  description: "Faça o cálculo juros empréstimo online. Simule parcelas, juros compostos, Tabela Price, Sistema SAC, IOF e CET total a pagar automaticamente.",
  isFree: true,
  seoConfig: {
    metaTitle: "Cálculo Juros Empréstimo – Tabela Price, SAC e IOF",
    metaDescription: "Faça o cálculo juros empréstimo online. Simule parcelas, juros compostos, Tabela Price, Sistema SAC, IOF e CET total a pagar automaticamente.",
    keywords: [
      "calculo juros emprestimo",
      "tabela price",
      "sistema sac",
      "juros compostos",
      "cet emprestimo",
    ],
    h1Title: "Cálculo Juros Empréstimo – Simulador Price, SAC e CET",
    faqs: ptCalculoJurosEmprestimoFaqs,
  },
  load: () => import("@/components/localized-tools/pt/calculo-juros-emprestimo"),
};
