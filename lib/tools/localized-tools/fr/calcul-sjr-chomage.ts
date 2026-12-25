import { frCalculSjrChomageFaqs } from "@/components/localized-tools/fr/calcul-sjr-chomage/faq";

export const frCalculSjrChomage = {
  slug: "calcul-sjr-chomage",
  translationKey: "calcul-sjr-chomage",
  title: "Calcul SJR Chômage",
  description: "Calculez votre salaire journalier de référence chômage et votre allocation ARE brute et nette. Intégrez vos salaires, primes, âge et périodes sans emploi.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcul SJR Chômage – Simulateur ARE France Travail",
    metaDescription: "Calculez votre salaire journalier de référence chômage et votre allocation ARE brute et nette. Intégrez vos salaires, primes, âge et périodes sans emploi.",
    keywords: [
      "sjr chômage",
      "calcul sjr chomage",
      "allocation are calcul",
      "france travail sjr",
    ],
    h1Title: "Calcul SJR Chômage – Simulateur Salaire Journalier et ARE",
    faqs: frCalculSjrChomageFaqs,
  },
  load: () => import("@/components/localized-tools/fr/calcul-sjr-chomage"),
};
