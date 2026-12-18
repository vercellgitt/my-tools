import { ptCalculoRescisaoComFgtsEMultaFaqs } from "@/components/localized-tools/pt/calculo-rescisao-com-fgts-e-multa/faq";

export const ptCalculoRescisaoComFgtsEMulta = {
  slug: "calculo-rescisao-com-fgts-e-multa",
  translationKey: "calculo-rescisao-com-fgts-e-multa",
  title: "Cálculo de Rescisão com FGTS e Multa",
  description: "Faça o cálculo rescisão com FGTS e multa de 40% ou 20%. Simule aviso prévio, férias proporcionais, 1/3 constitucional, 13º e saldo de salário.",
  isFree: true,
  seoConfig: {
    metaTitle: "Cálculo Rescisão com FGTS e Multa 40% ou 20%",
    metaDescription: "Faça o cálculo rescisão com FGTS e multa de 40% ou 20%. Simule aviso prévio, férias proporcionais, 1/3 constitucional, 13º e saldo de salário.",
    keywords: [
      "cálculo rescisão com fgts e multa",
      "rescisão trabalhista",
      "multa fgts 40%",
      "aviso prévio",
      "férias proporcionais",
    ],
    h1Title: "Cálculo Rescisão com FGTS e Multa – Simulador Trabalhista CLT",
    faqs: ptCalculoRescisaoComFgtsEMultaFaqs,
  },
  load: () => import("@/components/localized-tools/pt/calculo-rescisao-com-fgts-e-multa"),
};
