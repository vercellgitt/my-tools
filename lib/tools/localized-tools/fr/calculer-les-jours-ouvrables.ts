import { frCalculerLesJoursOuvrablesFaqs } from "@/components/localized-tools/fr/calculer-les-jours-ouvrables/faq";

export const frCalculerLesJoursOuvrables = {
  slug: "calculer-les-jours-ouvrables",
  title: "Calculer les Jours Ouvrables et Jours Ouvrés",
  description:
    "Calculez gratuitement les jours ouvrables et jours ouvrés entre deux dates avec déduction des jours fériés français et estimation d'échéance.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcul Jours Ouvrables et Ouvrés – Calculateur Gratuit",
    metaDescription:
      "Calculateur gratuit de jours ouvrables et jours ouvrés en France. Déduisez les week-ends et jours fériés et estimez vos délais facilement.",
    keywords: [
      "calcul jours ouvrables",
      "calcul jours ouvrés",
      "calcul jours ouvres",
      "calculatrice jours ouvrés",
      "calculer les jours ouvrables",
      "jour ouvrable jour ouvré",
      "jours ouvrables calcul",
      "nombre de jours ouvrables",
    ],
    h1Title: "Calculer les Jours Ouvrables et Jours Ouvrés – Calculateur Gratuit",
    faqs: frCalculerLesJoursOuvrablesFaqs,
  },
  load: () => import("@/components/localized-tools/fr/calculer-les-jours-ouvrables"),
};