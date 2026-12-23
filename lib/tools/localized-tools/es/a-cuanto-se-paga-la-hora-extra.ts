import { esHorasExtrasFaqs } from "@/components/localized-tools/es/a-cuanto-se-paga-la-hora-extra/faq";

export const esHorasExtrasToolDef = {
  slug: "a-cuanto-se-paga-la-hora-extra",
  translationKey: "a-cuanto-se-paga-la-hora-extra",
  title: "Calculadora de Horas Extras",
  description: "Calcula el valor exacto de tus horas extras ordinarias, dominicales y festivas con recargos configurables y cálculo instantáneo.",
  isFree: true,
  seoConfig: {
    metaTitle: "A Cuanto Se Paga la Hora Extra – Calculadora Online",
    metaDescription: "Descubre a cuanto se paga la hora extra y las horas extras ordinarias, festivas o nocturnas con cálculo automático y recargo personalizable.",
    keywords: [
      "a como se paga la hora extra",
      "a cuanto esta la hora extra",
      "a cuanto se paga la hora extra",
      "a cuanto se paga las horas extras",
      "como se debe pagar las horas extras",
      "como se paga hora extra",
      "cuanto esta la hora extra",
      "cuanto se paga la hora extra",
      "cuanto se paga las horas extras",
      "cuanto se paga por hora extra",
      "cuanto vale la hora extra",
      "cuanto vale mi hora extra",
      "en cuanto esta la hora extra",
      "en cuanto se paga la hora extra",
      "hora extra cuanto se paga",
      "la hora extra como se paga",
      "pago de hora extra",
      "pago horas extraordinarias"
],
    h1Title: "A Cuanto Se Paga la Hora Extra – Calculadora de Horas Extras",
    faqs: esHorasExtrasFaqs,
  },
  load: () => import("@/components/localized-tools/es/a-cuanto-se-paga-la-hora-extra"),
};
