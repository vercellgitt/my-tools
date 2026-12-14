import { roCalculatorTimpFaqs } from "@/components/localized-tools/ro/calculator-de-timp/faq";

export const roCalculatorTimp = {
  slug: "calculator-de-timp",
  translationKey: "time-calculator",
  title: "Calculator de Timp",
  description: "Adună sau scade cu ușurință intervale de timp complexe exprimate în zile, ore, minute și secunde. Un instrument indispensabil pentru gestionarea timpului.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculator de Timp Online – Adunare și Scădere Ore și Minute",
    metaDescription: "Un calculator timp și calculator de timp eficient pentru a aduna sau scădea zile, ore, minute și secunde. Ideal pentru pontaj, proiecte și planificare zilnică.",
    keywords: [
      "calculator timp",
      "calculator de timp",
      "calculator timpi",
      "adunare si scadere timp",
      "calcul durata timp"
],
    h1Title: "Calculator de Timp – Adună și Scade Zile, Ore, Minute și Secunde",
    faqs: roCalculatorTimpFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calculator-de-timp"),
};
