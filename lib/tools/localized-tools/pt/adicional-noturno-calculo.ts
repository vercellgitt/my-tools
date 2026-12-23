import { ptAdicionalNoturnoCalculoFaqs } from "@/components/localized-tools/pt/adicional-noturno-calculo/faq";

export const ptAdicionalNoturnoCalculo = {
  slug: "adicional-noturno-calculo",
  translationKey: "adicional-noturno-calculo",
  title: "Adicional Noturno Cálculo CLT",
  description: "Faça o adicional noturno cálculo online com hora ficta de 52m30s. Descubra o salário líquido com adicional noturno urbano (20%) ou rural (25%) grátis.",
  isFree: true,
  seoConfig: {
    metaTitle: "Adicional Noturno Cálculo – Hora Noturna Reduzida 20% e 25%",
    metaDescription: "Faça o adicional noturno cálculo online com hora ficta de 52m30s. Descubra o salário líquido com adicional noturno urbano (20%) ou rural (25%) grátis.",
    keywords: [
      "adicional noturno cálculo",
      "adicional noturno calculo",
      "calcular o adicional noturno",
      "como calcular hora noturna",
      "calculadora salario com adicional noturno",
      "calculadora salario liquido com adicional noturno",
      "calcular salário com adicional noturno"
    ],
    h1Title: "Adicional Noturno Cálculo – Hora Noturna Reduzida CLT",
    faqs: ptAdicionalNoturnoCalculoFaqs,
  },
  load: () => import("@/components/localized-tools/pt/adicional-noturno-calculo"),
};
