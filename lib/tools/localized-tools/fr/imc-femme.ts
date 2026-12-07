import type { ToolDefinition } from "../../types";
import { frImcFemmeFaqs } from "@/components/localized-tools/fr/imc-femme/faq";

export const frImcFemme: ToolDefinition = {
  slug: 'imc-femme',
  translationKey: 'imc-femme',
  title: 'IMC Femme : Calcul Gratuit et Indicateur Abdominal en Ligne',
  description:
    'Effectuez votre calcul imc femme gratuitement en ligne. Résultat instantané avec poids normal, indicateur abdominal selon le tour de taille et conseils.',
  isFree: true,
  seoConfig: {
    metaTitle: 'IMC Femme : Calcul IMC Femme Gratuit et Analyse Complète',
    metaDescription:
      'Effectuez votre calcul imc femme gratuitement en ligne. Résultat instantané avec poids normal, indicateur abdominal selon le tour de taille et conseils.',
    keywords: [
      'imc femme',
      'calcul imc femme',
      'imc femme calcul',
      'calculer imc femme',
      'calcule imc femme',
      'imc pour femme',
      'imc femme âge',
      'imc normal femme'
    ],
    h1Title: 'IMC Femme : Calcul Gratuit, Poids Normal et Indicateur Abdominal',
    faqs: frImcFemmeFaqs,
  },
  load: () => import("@/components/localized-tools/fr/imc-femme"),
};
