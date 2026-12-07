import { esBmiClassificationFaqs } from "@/components/localized-tools/es/bmi-classification/faq";

export const esBmiClassification = {
  slug: "tabla-indice-masa-corporal",
  translationKey: "bmi-classification",
  title: "Tabla y Clasificación del IMC",
  description: "Consulta la tabla del IMC oficial y calcula tu posición exacta. Revisa los rangos de IMC, valores normales, sobrepeso y clasificación del índice de masa corporal.",
  isFree: true,
  seoConfig: {
    metaTitle: "Tabla y Clasificación del IMC – Rangos, Valores Normales, Sobrepeso y Obesidad",
    metaDescription: "Consulta la tabla del IMC oficial y calcula tu posición exacta. Revisa los rangos de IMC, valores normales, sobrepeso y clasificación del índice de masa corporal.",
    keywords: [
      "imc tabla",
      "imc tablas",
      "tabla del imc",
      "tabla de imc para adultos",
      "tabla de imc en mujeres",
      "tabla imc hombre",
      "clasificacion del indice de masa corporal",
      "clasificacion indice de masa corporal",
      "imc rangos",
      "rangos de imc",
      "imc valores",
      "imc valores normales",
      "índice de masa corporal tabla",
      "indice de masa corporal rango",
      "imc ideal",
      "imc sobrepeso",
      "imc obesidad"
    ],
    h1Title: "Tabla y Clasificación del IMC – Rangos Oficiales y Valores Normales",
    faqs: esBmiClassificationFaqs,
  },
  load: () => import("@/components/localized-tools/es/bmi-classification"),
};
