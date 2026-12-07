import { deMarktanteilRechnerFaqs } from "@/components/localized-tools/de/marktanteil-rechner/faq";

export const deMarktanteilRechner = {
  slug: "marktanteil-rechner",
  translationKey: "marktanteil-rechner",
  title: "Marktanteil Rechner",
  description: "Berechne den prozentualen Marktanteil eines Unternehmens oder Produkts.",
  isFree: true,
  seoConfig: {
    metaTitle: "Marktanteil Rechner online berechnen | Kostenloser Rechner",
    metaDescription: "Berechne den prozentualen Marktanteil eines Unternehmens oder Produkts. Kostenlos, direkt im Browser und ohne Registrierung.",
    keywords: [
      "marktanteil"
],
    h1Title: "Marktanteil Rechner",
    faqs: deMarktanteilRechnerFaqs,
  },
  load: () => import("@/components/localized-tools/de/marktanteil-rechner"),
};
