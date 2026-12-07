import type { ToolDefinition } from "../../types";
import { frFormuleCalculImcFaqs } from "@/components/localized-tools/fr/formule-calcul-imc/faq";

export const frFormuleCalculImc: ToolDefinition = {
  slug: 'formule-calcul-imc',
  translationKey: 'formule-calcul-imc',
  title: 'Indice de Masse Corporelle Formule : Méthode et Calcul Pas à Pas',
  description:
    'Comprenez la indice de masse corporelle formule avec un calcul détaillé, des exemples concrets et un outil gratuit en ligne.',
  isFree: true,
  seoConfig: {
    metaTitle: 'Indice de Masse Corporelle Formule : Calcul Détaillé Gratuit',
    metaDescription:
      'Comprenez la indice de masse corporelle formule avec un calcul détaillé, des exemples concrets et un outil gratuit en ligne.',
    keywords: [
      'indice de masse corporelle formule',
      'calcul indice de masse corporelle formule',
      'formule calcule imc',
      'formule imc',
      'formule imc calcul',
      'formule pour imc',
      'calcul imc formule',
      'calcul imc comment',
      'bmi comment calculer'
    ],
    h1Title: 'Indice de Masse Corporelle Formule : Explication et Calcul Pas à Pas',
    faqs: frFormuleCalculImcFaqs,
  },
  load: () => import("@/components/localized-tools/fr/formule-calcul-imc"),
};
