import { frCalculateurIjssMaladieFaqs } from "@/components/localized-tools/fr/calculateur-ijss-maladie/faq";

export const frCalculateurIjssMaladie = {
  slug: "calculateur-ijss-maladie",
  translationKey: "calculateur-ijss-maladie",
  title: "Calculateur IJSS Maladie",
  description: "Estimez vos indemnités journalières CPAM avec notre simulateur calcul IJSS maladie gratuit. Salaire journalier, carence, brut/net et total estimé en direct.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcul IJSS Maladie – Simulateur CPAM gratuit et précis",
    metaDescription: "Estimez vos indemnités journalières CPAM avec notre simulateur calcul IJSS maladie gratuit. Salaire journalier, carence, brut/net et total estimé en direct.",
    keywords: [
      "calcul ijss maladie",
      "calcul indemnités journalières cpam",
      "arrêt maladie salaire calcul",
      "calcul salaire arret maladie",
      "calcul des indemnités journalières",
      "calcul ijss",
      "calcul indemnités journalières",
      "simulateur ijss maladie",
      "indemnité arrêt de travail",
      "montant indemnités journalières",
      "pourcentage salaire arret maladie",
    ],
    h1Title: "Calculateur IJSS Maladie – Simulateur des indemnités journalières CPAM",
    faqs: frCalculateurIjssMaladieFaqs,
  },
  load: () => import("@/components/localized-tools/fr/calculateur-ijss-maladie"),
};
