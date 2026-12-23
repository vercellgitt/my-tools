import { ptCalculoDeSobreavisoFaqs } from "@/components/localized-tools/pt/calculo-de-sobreaviso/faq";

export const ptCalculoDeSobreaviso = {
  slug: "calculo-de-sobreaviso",
  translationKey: "calculo-de-sobreaviso",
  title: "Cálculo de Sobreaviso CLT",
  description: "Realize o cálculo de sobreaviso conforme o Art. 244 da CLT. Apure automaticamente 1/3 da hora normal, reflexo no DSR e horas trabalhadas em chamado.",
  isFree: true,
  seoConfig: {
    metaTitle: "Cálculo de Sobreaviso – Adicional 1/3 e DSR Online CLT",
    metaDescription: "Realize o cálculo de sobreaviso conforme o Art. 244 da CLT. Apure automaticamente 1/3 da hora normal, reflexo no DSR e horas trabalhadas em chamado.",
    keywords: [
      "cálculo de sobreaviso"
    ],
    h1Title: "Cálculo de Sobreaviso – Adicional de 1/3 e Reflexo DSR",
    faqs: ptCalculoDeSobreavisoFaqs,
  },
  load: () => import("@/components/localized-tools/pt/calculo-de-sobreaviso"),
};
