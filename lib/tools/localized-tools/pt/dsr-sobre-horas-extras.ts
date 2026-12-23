import { ptDsrSobreHorasExtrasFaqs } from "@/components/localized-tools/pt/dsr-sobre-horas-extras/faq";

export const ptDsrSobreHorasExtras = {
  slug: "dsr-sobre-horas-extras",
  translationKey: "dsr-sobre-horas-extras",
  title: "DSR sobre Horas Extras",
  description: "Calcule o dsr sobre horas extras, adicional noturno, comissão e desconto por faltas. Ferramenta gratuita e automática segundo a legislação trabalhista.",
  isFree: true,
  seoConfig: {
    metaTitle: "DSR sobre Horas Extras – Cálculo de Reflexo, Comissão e Falta",
    metaDescription: "Calcule o dsr sobre horas extras, adicional noturno, comissão e desconto por faltas. Ferramenta gratuita e automática segundo a legislação trabalhista.",
    keywords: [
      "dsr sobre horas extras",
      "dsr de hora extra",
      "dsr de horas extras",
      "dsr hora extra",
      "dsr sobre hora extra",
      "dsr horas extras",
      "dsr s adicional noturno",
      "dsr s horas extras",
      "dsr salario",
      "dsr variavel",
      "hora dsr",
      "horas dsr",
      "horas faltas dsr",
      "reflexo extra dsr",
      "reflexo hora extra dsr",
      "calcular dsr sobre comissão"
    ],
    h1Title: "DSR sobre Horas Extras – Reflexo, Comissão e Adicional Noturno",
    faqs: ptDsrSobreHorasExtrasFaqs,
  },
  load: () => import("@/components/localized-tools/pt/dsr-sobre-horas-extras"),
};
