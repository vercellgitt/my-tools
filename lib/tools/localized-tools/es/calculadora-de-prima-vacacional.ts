import { esPrimaVacacionalFaqs } from "@/components/localized-tools/es/calculadora-de-prima-vacacional/faq";

export const esPrimaVacacional = {
  slug: "calculadora-de-prima-vacacional",
  translationKey: "calculadora-de-prima-vacacional",
  title: "Calculadora de Prima Vacacional (México)",
  description: "Calcula prima vacacional por ley en México según la LFT. Obtén tus días de vacaciones, importe vacacional, prima proporcional y salario diario integrado.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora de Prima Vacacional México LFT | Gratis",
    metaDescription: "Calcula prima vacacional por ley en México según la LFT. Obtén tus días de vacaciones, importe vacacional, prima proporcional y salario diario integrado.",
    keywords: [
      "calculadora de prima vacacional",
      "calcula prima vacacional",
      "prima vacacional por ley"
    ],
    h1Title: "Calculadora de Prima Vacacional en México (LFT)",
    faqs: esPrimaVacacionalFaqs,
  },
  load: () => import("@/components/localized-tools/es/calculadora-de-prima-vacacional"),
};
