import type { ToolDefinition } from "../../types";
import { frBmiCalculatorFaqs } from "@/components/localized-tools/fr/bmi-calculator/faq";

export const frBmiCalculator: ToolDefinition = {
  slug: 'indice-de-masse-corporelle',
  translationKey: 'bmi-calculator',
  title: 'Indice de Masse Corporelle (IMC) : Calcul Rapide et Gratuit',
  description:
    'Calculez votre indice de masse corporelle en ligne gratuitement et instantanément. Obtenez votre score IMC, catégorie, poids normal et interprétation claire.',
  isFree: true,
  seoConfig: {
    metaTitle: 'Indice de Masse Corporelle : Calcul IMC Gratuit en Ligne',
    metaDescription:
      'Calculez votre indice de masse corporelle en ligne gratuitement et instantanément. Obtenez votre score IMC, catégorie, poids normal et interprétation claire.',
    keywords: [
      'indice de masse corporelle',
      'calcul imc',
      'indice masse corporelle',
      'indice de masse corporel',
      'indice masse corporelle calcul',
      'imc comment le calculer',
      'calculateur imc',
      'calculer son imc',
      'calculer mon imc',
      'imc adulte'
    ],
    h1Title: 'Indice de Masse Corporelle : Calcul IMC Gratuit et Instantané',
    faqs: frBmiCalculatorFaqs,
  },
  load: () => import("@/components/localized-tools/fr/bmi-calculator"),
};
