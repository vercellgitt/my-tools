import { frCalculSmicBrutEnNetFaqs } from "@/components/localized-tools/fr/calcul-smic-brut-en-net/faq";

export const frCalculSmicBrutEnNet = {
  slug: "calcul-smic-brut-en-net",
  translationKey: "calcul-smic-brut-en-net",
  title: "Calcul SMIC brut en net",
  description: "Calculez le SMIC brut en net en France et à Mayotte automatiquement. Inclut contrat classique, apprentissage, mutuelle et historique.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcul SMIC brut en net – Simulateur gratuit 2026",
    metaDescription: "Estimez votre SMIC brut en net en ligne gratuitement. Calcul automatique horaire, journalier, hebdomadaire, mensuel et annuel pour France et Mayotte.",
    keywords: [
      "calcul smic brut en net",
      "calcul smic brut net",
      "calculer le smic brut en net",
      "salaire brut et net smic",
      "salaire smic brut net",
      "smic brut net",
      "smic brut net calcul",
    ],
    h1Title: "Calcul SMIC Brut en Net – Simulateur Officiel France & Mayotte",
    faqs: frCalculSmicBrutEnNetFaqs,
  },
  load: () => import("@/components/localized-tools/fr/calcul-smic-brut-en-net"),
};
