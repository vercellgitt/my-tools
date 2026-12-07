import type { ToolDefinition } from "../../types";
import { frCalculateurPoidsIdealFaqs } from "@/components/localized-tools/fr/calculateur-poids-ideal/faq";

export const frCalculateurPoidsIdeal: ToolDefinition = {
  slug: 'calculateur-poids-ideal',
  translationKey: 'calculateur-poids-ideal',
  title: 'Calcul Poids Idéal : Lorentz, Devine, Hamwi, Robinson et Creff',
  description:
    'Réalisez un calcul poids ideal gratuit et instantané. Comparez Lorentz, Devine, Hamwi, Robinson et Creff selon votre taille et morphologie.',
  isFree: true,
  seoConfig: {
    metaTitle: 'Calcul Poids Idéal : Formules Lorentz, Devine et Creff en Ligne',
    metaDescription:
      'Réalisez un calcul poids ideal gratuit et instantané. Comparez Lorentz, Devine, Hamwi, Robinson et Creff selon votre taille et morphologie.',
    keywords: [
      'calcul poids ideal',
      'calcul poid ideal',
      'calcul du poids idéal',
      'calculer le poids idéal',
      'poids taille',
      'poids idéal femme',
      'homme poids ideal'
    ],
    h1Title: 'Calcul Poids Idéal : Comparatif Gratuit par Formules et Morphologie',
    faqs: frCalculateurPoidsIdealFaqs,
  },
  load: () => import("@/components/localized-tools/fr/calculateur-poids-ideal"),
};
