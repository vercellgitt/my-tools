import { esBmiChildrenFaqs } from "@/components/localized-tools/es/bmi-children/faq";

export const esBmiChildren = {
  slug: "indice-masa-corporal-infantil",
  translationKey: "bmi-children",
  title: "IMC Infantil y Adolescentes",
  description: "Calcula el índice de masa corporal infantil y juvenil con percentiles por edad y sexo (CDC/OMS). Evaluación precisa de IMC pediátrico para niños y adolescentes.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora IMC Infantil y Adolescentes – Percentiles CDC y Pediatría",
    metaDescription: "Calcula el índice de masa corporal infantil y juvenil con percentiles por edad y sexo (CDC/OMS). Evaluación precisa de IMC pediátrico para niños y adolescentes.",
    keywords: [
      "imc pediatrico",
      "imc pediatría",
      "imc adolescentes",
      "imc para niños",
      "imc en niños",
      "imc infantil",
      "índice de masa corporal infantil",
      "índice de masa corporal pediatría",
      "índice de masa corporal bebés",
      "imc bebe",
      "imc cdc",
      "cdc imc"
    ],
    h1Title: "Calculadora de IMC Infantil y Adolescentes – Percentil Pediátrico CDC",
    faqs: esBmiChildrenFaqs,
  },
  load: () => import("@/components/localized-tools/es/bmi-children"),
};
