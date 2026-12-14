import { calculTempsTravailFaqs } from "@/components/localized-tools/fr/calcul-de-temps-de-travail/faq";

export const frCalculDeTempsDeTravail = {
  slug: "calcul-de-temps-de-travail",
  translationKey: "calcul-de-temps-de-travail",
  title: "Calcul de temps de travail et calcul heure de travail",
  description:
    "Calculez facilement vos heures de travail, pauses non payées, heures supplémentaires, formats décimaux et estimation de salaire brut en ligne.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcul de temps de travail & calcul heure de travail",
    metaDescription:
      "Calcul de temps de travail et calcul heure de travail gratuit : heures sup, pauses, format décimal et export CSV instantané sans inscription.",
    keywords: [
      "calcul heure de travail",
      "calculateur de temps de travail",
      "calculatrice heure de travail",
      "calcul de temps de travail",
      "calculatrice temps de travail",
      "calculateur temps de travail",
      "calculatrice des heures de travail",
      "calculatrice d heure de travail",
      "calculateur heure travail",
      "calculateur horaire de travail",
      "calculatrice horaire travail",
      "calculateur heures travail",
      "calculatrice temps travail",
    ],
    h1Title:
      "Calcul de temps de travail et calcul heure de travail en ligne",
    faqs: calculTempsTravailFaqs,
  },
  load: () =>
    import("@/components/localized-tools/fr/calcul-de-temps-de-travail"),
};
