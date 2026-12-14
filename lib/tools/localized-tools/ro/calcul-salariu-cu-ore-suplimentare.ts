import { roCalculatorSalariuFaqs } from "@/components/localized-tools/ro/calcul-salariu-cu-ore-suplimentare/faq";

export const roCalculatorSalariu = {
  slug: "calcul-salariu-cu-ore-suplimentare",
  translationKey: "salary-overtime-calculator",
  title: "Calculator Salariu cu Ore Suplimentare",
  description: "Calculează salariul net și brut în România, incluzând orele suplimentare, tichetele de masă și opțiunile pentru contracte part-time de 4 ore sau 2 ore.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcul Salariu cu Ore Suplimentare – Normă 8, 4 și 2 Ore",
    metaDescription: "Realizează un calcul salarii cu ore suplimentare complet. Suportă calcul salariu 4 ore, calculator salariu 2 ore și normă întreagă cu taxe actualizate.",
    keywords: [
      "calcul salarii cu ore suplimentare",
      "calcul salariu 4 ore",
      "calcul salariu cu ore suplimentare",
      "calculator salariu 2 ore",
      "calculator salariu net si brut"
],
    h1Title: "Calculator Salariu cu Ore Suplimentare – Normă Întreagă, 4 Ore și 2 Ore",
    faqs: roCalculatorSalariuFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calcul-salariu-cu-ore-suplimentare"),
};
