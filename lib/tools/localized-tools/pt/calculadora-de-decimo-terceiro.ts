import { ptCalculadoraDeDecimoTerceiroFaqs } from "@/components/localized-tools/pt/calculadora-de-decimo-terceiro/faq";

export const ptCalculadoraDeDecimoTerceiro = {
  slug: "calculadora-de-decimo-terceiro",
  translationKey: "calculadora-de-decimo-terceiro",
  title: "Calculadora de Décimo Terceiro",
  description: "Calculadora de décimo terceiro salário proporcional e integral. Calcule 1ª e 2ª parcela do 13º salário com descontos de INSS e IRRF em segundos.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora de Décimo Terceiro 2026 – 1ª e 2ª Parcela",
    metaDescription: "Calculadora de décimo terceiro salário proporcional e integral. Calcule 1ª e 2ª parcela do 13º salário com descontos de INSS e IRRF em segundos.",
    keywords: [
      "calculadora de décimo terceiro",
      "calcular decimo terceiro",
      "calculadora 13 salario",
      "cálculo do décimo terceiro",
      "decimo terceiro como calcular",
      "calculadora décimo terceiro proporcional",
    ],
    h1Title: "Calculadora de Décimo Terceiro – Cálculo do 13º Salário 2026",
    faqs: ptCalculadoraDeDecimoTerceiroFaqs,
  },
  load: () => import("@/components/localized-tools/pt/calculadora-de-decimo-terceiro"),
};
