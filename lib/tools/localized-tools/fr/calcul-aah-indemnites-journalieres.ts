import { frCalculAahIjFaqs } from "@/components/localized-tools/fr/calcul-aah-indemnites-journalieres/faq";

export const frCalculAahIj = {
  slug: "calcul-aah-indemnites-journalieres",
  translationKey: "calcul-aah-indemnites-journalieres",
  title: "Calcul AAH et Indemnités Journalières",
  description: "Simulez l'impact de vos indemnités journalières sur le montant de votre AAH. Estimation mensuelle et trimestrielle des ressources retenues.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcul AAH et Indemnités Journalières – Cumul et Simulation",
    metaDescription: "Simulez l'impact de vos indemnités journalières sur le montant de votre AAH. Estimation mensuelle et trimestrielle des ressources retenues.",
    keywords: [
      "calcul aah et indemnités journalières",
      "aah et arrêt maladie",
      "cumul aah ijss",
    ],
    h1Title: "Calcul AAH et Indemnités Journalières – Simulateur de cumul",
    faqs: frCalculAahIjFaqs,
  },
  load: () => import("@/components/localized-tools/fr/calcul-aah-indemnites-journalieres"),
};
