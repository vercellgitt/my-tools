import { esAguinaldoSacFaqs } from "@/components/localized-tools/es/calculadora-de-aguinaldo-y-decimo-tercer-sueldo/faq";

export const esAguinaldoSac = {
  slug: "calculadora-de-aguinaldo-y-decimo-tercer-sueldo",
  translationKey: "calculadora-de-aguinaldo-y-decimo-tercer-sueldo",
  title: "Calculadora de Aguinaldo, SAC y Décimo Tercer Sueldo",
  description: "Calcula el aguinaldo proporcional, SAC y décimo tercer sueldo online gratis. Obtén el importe bruto, deducciones e importe neto exacto de tu período.",
  isFree: true,
  seoConfig: {
    metaTitle: "Cálculo Aguinaldos, SAC y Décimo Tercer Sueldo",
    metaDescription: "Calcula el aguinaldo proporcional, SAC y décimo tercer sueldo online gratis. Obtén el importe bruto, deducciones e importe neto exacto de tu período.",
    keywords: [
      "calculo aguinaldos",
      "calculadora decimo tercer sueldo",
      "calcular el aguinaldo proporcional",
      "calculo de aguinaldo proporcional",
      "calculo del sac"
    ],
    h1Title: "Calculadora de Cálculo Aguinaldos, SAC y Décimo Tercer Sueldo",
    faqs: esAguinaldoSacFaqs,
  },
  load: () => import("@/components/localized-tools/es/calculadora-de-aguinaldo-y-decimo-tercer-sueldo"),
};
