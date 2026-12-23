import { esFiniquitoBajaFaqs } from "@/components/localized-tools/es/calcular-finiquito-baja-voluntaria/faq";

export const esFiniquitoBajaToolDef = {
  slug: "calcular-finiquito-baja-voluntaria",
  translationKey: "calcular-finiquito-baja-voluntaria",
  title: "Calcular Finiquito Baja Voluntaria",
  description: "Estima tu finiquito por renuncia voluntaria incluyendo días pendientes, vacaciones no disfrutadas, pagas extras y preaviso.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcular Finiquito Baja Voluntaria – Estimador Online",
    metaDescription: "Calcular finiquito baja voluntaria con salario pendiente, vacaciones no disfrutadas, pagas extras prorrateadas y descuento por preaviso.",
    keywords: [
      "calcular finiquito baja voluntaria",
      "finiquito por renuncia voluntaria",
      "vacaciones no disfrutadas finiquito",
      "pagas extras prorrateadas finiquito",
      "descuento preaviso finiquito",
      "liquidacion baja voluntaria"
],
    h1Title: "Calcular Finiquito Baja Voluntaria – Liquidación Laboral",
    faqs: esFiniquitoBajaFaqs,
  },
  load: () => import("@/components/localized-tools/es/calcular-finiquito-baja-voluntaria"),
};
