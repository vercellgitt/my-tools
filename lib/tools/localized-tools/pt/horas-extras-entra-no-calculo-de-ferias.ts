import { ptHorasExtrasEntraNoCalculoDeFeriasFaqs } from "@/components/localized-tools/pt/horas-extras-entra-no-calculo-de-ferias/faq";

export const ptHorasExtrasEntraNoCalculoDeFerias = {
  slug: "horas-extras-entra-no-calculo-de-ferias",
  translationKey: "horas-extras-entra-no-calculo-de-ferias",
  title: "Horas Extras nas Férias",
  description: "Descubra como horas extras entra no cálculo de férias com 1/3 constitucional, média de DSR e abono pecuniário de 10 dias. Cálculo rápido online.",
  isFree: true,
  seoConfig: {
    metaTitle: "Horas Extras Entra no Cálculo de Férias? Simulador CLT",
    metaDescription: "Descubra como horas extras entra no cálculo de férias com 1/3 constitucional, média de DSR e abono pecuniário de 10 dias. Cálculo rápido online.",
    keywords: [
      "horas extras entra no calculo de ferias",
      "horas extras entram no calculo de ferias"
    ],
    h1Title: "Horas Extras Entra no Cálculo de Férias – Reflexo e 1/3 CLT",
    faqs: ptHorasExtrasEntraNoCalculoDeFeriasFaqs,
  },
  load: () => import("@/components/localized-tools/pt/horas-extras-entra-no-calculo-de-ferias"),
};
