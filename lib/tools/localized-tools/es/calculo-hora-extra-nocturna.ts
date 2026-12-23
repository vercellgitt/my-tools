import { esHoraExtraNocturnaFaqs } from "@/components/localized-tools/es/calculo-hora-extra-nocturna/faq";

export const esHoraExtraNocturnaToolDef = {
  slug: "calculo-hora-extra-nocturna",
  translationKey: "calculo-hora-extra-nocturna",
  title: "Cálculo Hora Extra Nocturna",
  description: "Calcula el recargo por trabajo nocturno y horas extraordinarias de noche con presets legales y cálculo automático sin recargas.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculo Hora Extra Nocturna – Plus Nocturno Online",
    metaDescription: "Calculo hora extra nocturna automático con recargo por nocturnidad configurable. Separa tarifa base, plus nocturno y total a cobrar.",
    keywords: [
      "calculo hora extra nocturna",
      "recargo hora extra nocturna",
      "plus de nocturnidad calculadora",
      "valor hora nocturna",
      "horas extras nocturnas pago",
      "calcular nocturnidad laboral"
],
    h1Title: "Calculo Hora Extra Nocturna – Recargo y Plus de Nocturnidad",
    faqs: esHoraExtraNocturnaFaqs,
  },
  load: () => import("@/components/localized-tools/es/calculo-hora-extra-nocturna"),
};
