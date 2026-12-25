import { frCalculTjmFaqs } from "@/components/localized-tools/fr/calcul-tjm/faq";

export const frCalculTjm = {
  slug: "calcul-tjm",
  translationKey: "calcul-tjm",
  title: "Calcul TJM en Salaire",
  description: "Convertissez votre TJM HT en salaire net ou estimez le TJM nécessaire selon votre revenu net souhaité. Chiffre d'affaires, frais et cotisations détaillés.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcul TJM en Salaire – Simulateur Portage Salarial HT/Net",
    metaDescription: "Convertissez votre TJM HT en salaire net ou estimez le TJM nécessaire selon votre revenu net souhaité. Chiffre d'affaires, frais et cotisations détaillés.",
    keywords: [
      "calculer tjm",
      "calcul tjm",
      "tjm en salaire",
      "tjm salaire",
    ],
    h1Title: "Calcul TJM en Salaire – Simulateur HT vers Salaire Net",
    faqs: frCalculTjmFaqs,
  },
  load: () => import("@/components/localized-tools/fr/calcul-tjm"),
};
