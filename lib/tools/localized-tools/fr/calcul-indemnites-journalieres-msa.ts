import { frCalculIjMsaFaqs } from "@/components/localized-tools/fr/calcul-indemnites-journalieres-msa/faq";

export const frCalculIjMsa = {
  slug: "calcul-indemnites-journalieres-msa",
  translationKey: "calcul-indemnites-journalieres-msa",
  title: "Calcul Indemnités Journalières MSA",
  description: "Estimez vos indemnités journalières MSA pour arrêt maladie agricole. Mode salarié ou non-salarié agricole, délai de carence et montant net estimé.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcul Indemnités Journalières MSA – Salarié & Non-Salarié",
    metaDescription: "Estimez vos indemnités journalières MSA pour arrêt maladie agricole. Mode salarié ou non-salarié agricole, délai de carence et montant net estimé.",
    keywords: [
      "calcul indemnités journalières msa",
      "indemnité journalière msa",
      "arrêt maladie msa",
    ],
    h1Title: "Calcul Indemnités Journalières MSA – Simulateur agricole gratuit",
    faqs: frCalculIjMsaFaqs,
  },
  load: () => import("@/components/localized-tools/fr/calcul-indemnites-journalieres-msa"),
};
