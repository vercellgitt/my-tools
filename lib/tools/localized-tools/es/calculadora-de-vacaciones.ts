import { esCalculadoraVacacionesFaqs } from "@/components/localized-tools/es/calculadora-de-vacaciones/faq";

export const esCalculadoraVacaciones = {
  slug: "calculadora-de-vacaciones",
  translationKey: "calculadora-de-vacaciones",
  title: "Calculadora de Vacaciones y Días de Vacaciones",
  description: "Usa el calculador de vacaciones para calcular días de vacaciones correspondientes, acumulados, pendientes, vacaciones proporcionales y salario vacacional.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcular Vacaciones y Días Proporcionales Online",
    metaDescription: "Usa el calculador de vacaciones para calcular días de vacaciones correspondientes, acumulados, pendientes, vacaciones proporcionales y salario vacacional.",
    keywords: [
      "calcular vacaciones",
      "calcular dias de vacaciones",
      "calcula vacaciones proporcionales",
      "calculador de vacaciones"
    ],
    h1Title: "Calculadora para Calcular Vacaciones y Días Proporcionales",
    faqs: esCalculadoraVacacionesFaqs,
  },
  load: () => import("@/components/localized-tools/es/calculadora-de-vacaciones"),
};
