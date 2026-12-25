import { frSimulateurIjssBrutNetFaqs } from "@/components/localized-tools/fr/simulateur-ijss-brut-en-net/faq";

export const frSimulateurIjssBrutNet = {
  slug: "simulateur-ijss-brut-en-net",
  translationKey: "simulateur-ijss-brut-en-net",
  title: "Simulateur IJSS Brut en Net",
  description: "Convertissez vos IJSS brutes en nettes instantanément. Détail de la CSG, CRDS, prélèvement à la source et calcul inverse net vers brut gratuit.",
  isFree: true,
  seoConfig: {
    metaTitle: "Simulateur IJSS Brut en Net – Calcul CSG, CRDS et Net",
    metaDescription: "Convertissez vos IJSS brutes en nettes instantanément. Détail de la CSG, CRDS, prélèvement à la source et calcul inverse net vers brut gratuit.",
    keywords: [
      "simulateur calcul ijss brut en net",
      "ijss brutes",
      "calcul ijss net",
      "csg crds ijss",
    ],
    h1Title: "Simulateur IJSS Brut en Net – Conversion et détail des retenues",
    faqs: frSimulateurIjssBrutNetFaqs,
  },
  load: () => import("@/components/localized-tools/fr/simulateur-ijss-brut-en-net"),
};
