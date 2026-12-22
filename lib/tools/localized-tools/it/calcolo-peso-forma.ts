import { calcoloPesoFormaFaqs } from "@/components/localized-tools/it/calcolo-peso-forma/faq";

export const calcoloPesoForma = {
  slug: "calcolo-peso-forma",
  translationKey: "healthy-weight-calculator",
  title: "Calcolo Peso Forma",
  description: "Calcolo peso forma automatico in base a età, sesso, altezza e circonferenza vita. Confronta intervallo sano e rapporto peso-altezza.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcolo Peso Forma: Intervallo Sano e Rapporto Vita",
    metaDescription: "Calcolo peso forma automatico in base a età, sesso, altezza e circonferenza vita. Confronta intervallo sano e rapporto peso-altezza.",
    keywords: [
      'calcolo peso forma',
      'peso forma calcolo',
      'peso forma donna',
      'calcolare il peso forma',
      'peso forma uomo',
      'calcola peso forma donna',
      'calcola pesoforma',
      'calcolatore del peso forma',
      'calcolatore di peso forma',
      'calcolo del peso forma donna',
      'calcolo del pesoforma',
      'calcolo di peso forma'
    ],
    h1Title: "Calcolo Peso Forma e Intervallo Sano per Età",
    faqs: calcoloPesoFormaFaqs,
  },
  load: () => import("@/components/localized-tools/it/calcolo-peso-forma"),
};
