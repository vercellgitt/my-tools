import type { ToolDefinition } from "../../types";
import { frImcEnfantAdolescentFaqs } from "@/components/localized-tools/fr/imc-enfant-adolescent/faq";

export const frImcEnfantAdolescent: ToolDefinition = {
  slug: 'imc-enfant-adolescent',
  translationKey: 'imc-enfant-adolescent',
  title: 'IMC Enfant Calcul : Courbe de Croissance et Percentile en Ligne',
  description:
    'Outil gratuit pour imc enfant calcul et suivi de croissance. Vérifiez le repère de percentile, la courbe imc et les références pédiatriques.',
  isFree: true,
  seoConfig: {
    metaTitle: 'IMC Enfant Calcul : Courbe IMC et Percentile Gratuit en Ligne',
    metaDescription:
      'Outil gratuit pour imc enfant calcul et suivi de croissance. Vérifiez le repère de percentile, la courbe imc et les références pédiatriques.',
    keywords: [
      'imc enfant calcul',
      'calcul imc enfant',
      'calculer imc enfant',
      'imc ados',
      'calcul imc ado',
      'calcul imc ados',
      'imc ado calcul',
      'courbe imc',
      'imc courbe'
    ],
    h1Title: 'IMC Enfant Calcul : Courbe de Croissance et Repères pour Enfants et Ados',
    faqs: frImcEnfantAdolescentFaqs,
  },
  load: () => import("@/components/localized-tools/fr/imc-enfant-adolescent"),
};
