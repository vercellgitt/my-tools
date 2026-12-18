import { esDocenteDomesticaFaqs } from "@/components/localized-tools/es/calculadora-de-sueldo-docente-y-empleada-domestica/faq";

export const esDocenteDomestica = {
  slug: "calculadora-de-sueldo-docente-y-empleada-domestica",
  translationKey: "calculadora-de-sueldo-docente-y-empleada-domestica",
  title: "Calculadora de Sueldo Docente y Empleada Doméstica",
  description: "Usa el calculador de sueldo docente y empleada doméstica. Obtén el valor por hora, antigüedad, adicionales, descuentos y total mensual o anual.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculador de Sueldo Docente y Empleada Doméstica",
    metaDescription: "Usa el calculador de sueldo docente y empleada doméstica. Obtén el valor por hora, antigüedad, adicionales, descuentos y total mensual o anual.",
    keywords: [
      "calculador de sueldo docente",
      "calculador sueldo docente",
      "calcular sueldo empleada domestica",
      "calculador de sueldo empleada domestica"
    ],
    h1Title: "Calculador de Sueldo Docente y Empleada Doméstica",
    faqs: esDocenteDomesticaFaqs,
  },
  load: () => import("@/components/localized-tools/es/calculadora-de-sueldo-docente-y-empleada-domestica"),
};
