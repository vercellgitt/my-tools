import { ptCalculoDeHorasExtrasFaqs } from "@/components/localized-tools/pt/calculo-de-horas-extras/faq";

export const ptCalculoDeHorasExtras = {
  slug: "calculo-de-horas-extras",
  translationKey: "calculo-de-horas-extras",
  title: "Cálculo de Horas Extras",
  description: "Calculadora de cálculo de horas extras online. Simule hora extra 50%, hora extra 100%, adicional noturno, feriados e DSR de forma automática.",
  isFree: true,
  seoConfig: {
    metaTitle: "Cálculo de Horas Extras – 50%, 100%, Noturno e DSR",
    metaDescription: "Calculadora de cálculo de horas extras online. Simule hora extra 50%, hora extra 100%, adicional noturno, feriados e DSR de forma automática.",
    keywords: [
      "calculo de horas extras",
      "hora extra 50%",
      "hora extra 100%",
      "adicional noturno",
      "dsr horas extras",
    ],
    h1Title: "Cálculo de Horas Extras – Simule 50%, 100%, Noturno e DSR",
    faqs: ptCalculoDeHorasExtrasFaqs,
  },
  load: () => import("@/components/localized-tools/pt/calculo-de-horas-extras"),
};
