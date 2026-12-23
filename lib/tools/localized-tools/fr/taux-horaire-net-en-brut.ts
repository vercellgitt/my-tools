import { frTauxHoraireNetEnBrutFaqs } from "@/components/localized-tools/fr/taux-horaire-net-en-brut/faq";

export const frTauxHoraireNetEnBrut = {
  slug: "taux-horaire-net-en-brut",
  translationKey: "taux-horaire-net-en-brut",
  title: "Taux horaire net en brut",
  description: "Convertissez votre taux horaire net en brut en France automatiquement avec estimation des cotisations et du coût employeur.",
  isFree: true,
  seoConfig: {
    metaTitle: "Taux horaire net en brut – Convertisseur gratuit 2026",
    metaDescription: "Calculez votre taux horaire net en brut en ligne gratuitement. Conversion immédiate avant ou après impôt, mutuelle, primes et statut cadre ou non-cadre.",
    keywords: [
      "calcul taux horaire net en brut",
      "conversion taux horaire net en brut",
      "salaire horaire net brut",
      "salaire horaire net en brut",
      "taux horaire net en brut",
    ],
    h1Title: "Taux Horaire Net en Brut – Convertisseur Gratuit France (2026)",
    faqs: frTauxHoraireNetEnBrutFaqs,
  },
  load: () => import("@/components/localized-tools/fr/taux-horaire-net-en-brut"),
};
