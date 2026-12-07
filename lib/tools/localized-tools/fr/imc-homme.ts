import type { ToolDefinition } from "../../types";
import { frImcHommeFaqs } from "@/components/localized-tools/fr/imc-homme/faq";

export const frImcHomme: ToolDefinition = {
  slug: 'imc-homme',
  translationKey: 'imc-homme',
  title: 'IMC Homme : Calculateur Gratuit et Rapide pour Homme',
  description:
    'Calcul imc homme gratuit et instantané. Consultez votre score, poids idéal indicatif, tour de taille et recommandations pour adultes.',
  isFree: true,
  seoConfig: {
    metaTitle: 'IMC Homme : Calculer son IMC Homme Gratuitement en Ligne',
    metaDescription:
      'Calcul imc homme gratuit et instantané. Consultez votre score, poids idéal indicatif, tour de taille et recommandations pour adultes.',
    keywords: [
      'imc homme',
      'calcul imc homme',
      'calculer imc homme',
      'imc pour homme',
      'imc pour les hommes',
      'imc homme calcul',
      'imc calculer homme'
    ],
    h1Title: 'IMC Homme : Calculateur Gratuit et Analyse pour Homme Adulte',
    faqs: frImcHommeFaqs,
  },
  load: () => import("@/components/localized-tools/fr/imc-homme"),
};
