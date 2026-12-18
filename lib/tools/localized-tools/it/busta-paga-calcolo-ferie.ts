import { bustaPagaCalcoloFerieFaqs } from "@/components/localized-tools/it/busta-paga-calcolo-ferie/faq";

export const itBustaPagaCalcoloFerie = {
  slug: "busta-paga-calcolo-ferie",
  translationKey: "vacation-leave-calculator-it",
  title: "Calcolatore Ferie e Permessi",
  description: "Calcola automaticamente ferie maturate, ferie godute, ferie residue in ore e giorni e relativo controvalore economico in busta paga.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcolatore Ferie e Permessi: Maturazione e Residui",
    metaDescription: "Calcola ferie maturate, ferie godute, ferie residue in ore e giorni e valore economico in busta paga in modo automatico e gratuito.",
    keywords: ["busta paga calcolo ferie", "busta paga ferie", "busta paga ferie godute", "busta paga ferie maturate", "calcolare ferie busta paga", "calcolo delle ferie in busta paga", "calcolo delle ferie in ore", "calcolo ferie in busta paga"],
    h1Title: "Calcolatore Ferie e Permessi: Maturazione, Residui e Valore Economico",
    faqs: bustaPagaCalcoloFerieFaqs,
  },
  load: () => import("@/components/localized-tools/it/busta-paga-calcolo-ferie"),
};
