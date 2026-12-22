import { calcoloPesoIdealeFaqs } from "@/components/localized-tools/it/calcolo-peso-ideale/faq";

export const calcoloPesoIdeale = {
  slug: "calcolo-peso-ideale",
  translationKey: "ideal-weight-calculator",
  title: "Calcolo Peso Ideale",
  description: "Calcolo peso ideale automatico per uomo e donna con confronto tra formule Lorentz, Devine, Robinson e Miller. Gratis e immediato.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcolo Peso Ideale: Formule Lorentz, Devine e IMC",
    metaDescription: "Calcolo peso ideale automatico per uomo e donna con confronto tra formule Lorentz, Devine, Robinson e Miller. Gratis e immediato.",
    keywords: [
      'calcolo peso ideale',
      'calcola peso ideale',
      'calcolo del peso ideale',
      'calcolare il peso ideale',
      'calcolatore di peso ideale',
      'peso ideale',
      'peso ideale donna',
      'peso ideale calcolo',
      'calcolo peso ideale donna',
      'calcolatore peso ideale donna',
      'calcolo del peso ideale donna',
      'calcolo di peso ideale'
    ],
    h1Title: "Calcolo Peso Ideale Online con Formule Mediche",
    faqs: calcoloPesoIdealeFaqs,
  },
  load: () => import("@/components/localized-tools/it/calcolo-peso-ideale"),
};
