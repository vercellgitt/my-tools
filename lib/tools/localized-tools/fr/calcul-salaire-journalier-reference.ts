import { frCalculSjrMaladieFaqs } from "@/components/localized-tools/fr/calcul-salaire-journalier-reference/faq";

export const frCalculSjrMaladie = {
  slug: "calcul-salaire-journalier-reference",
  translationKey: "calcul-salaire-journalier-reference",
  title: "Calcul SJR Maladie",
  description: "Calculez votre salaire journalier de référence maladie (SJR) automatiquement. Intégrez vos salaires bruts, primes, plafond SMIC et estimez vos IJSS.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcul du Salaire Journalier de Référence – Simulateur SJR",
    metaDescription: "Calculez votre salaire journalier de référence maladie (SJR) automatiquement. Intégrez vos salaires bruts, primes, plafond SMIC et estimez vos IJSS.",
    keywords: [
      "calcul du salaire journalier de référence",
      "calcul du sjr",
      "calcul du salaire journalier",
      "calcul sjr",
      "salaire journalier de référence",
      "salaire journalier",
      "simulateur calcul sjr",
    ],
    h1Title: "Calcul du Salaire Journalier de Référence – Simulateur SJR Maladie",
    faqs: frCalculSjrMaladieFaqs,
  },
  load: () => import("@/components/localized-tools/fr/calcul-salaire-journalier-reference"),
};
