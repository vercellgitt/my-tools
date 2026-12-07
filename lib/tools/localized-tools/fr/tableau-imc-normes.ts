import type { ToolDefinition } from "../../types";
import { frTableauImcNormesFaqs } from "@/components/localized-tools/fr/tableau-imc-normes/faq";

export const frTableauImcNormes: ToolDefinition = {
  slug: 'tableau-imc-normes',
  translationKey: 'tableau-imc-normes',
  title: 'Tableau IMC : Normes, Échelle OMS et Seuils de Poids en Ligne',
  description:
    "Explorez le tableau imc et les normes de référence gratuitement. Identifiez votre position sur l'échelle et votre plage de poids normal.",
  isFree: true,
  seoConfig: {
    metaTitle: 'Tableau IMC : Normes, Échelle et Seuils Gratuitement en Ligne',
    metaDescription:
      "Explorez le tableau imc et les normes de référence gratuitement. Identifiez votre position sur l'échelle et votre plage de poids normal.",
    keywords: [
      'tableau imc',
      'tableau imc femme',
      'tableau imc homme',
      'tableau indice masse corporelle',
      'indice de masse corporelle normal',
      'imc obésité',
      'imc et surpoids',
      'normes imc',
      'échelle imc'
    ],
    h1Title: 'Tableau IMC : Normes, Échelle de Référence et Seuils de Poids',
    faqs: frTableauImcNormesFaqs,
  },
  load: () => import("@/components/localized-tools/fr/tableau-imc-normes"),
};
