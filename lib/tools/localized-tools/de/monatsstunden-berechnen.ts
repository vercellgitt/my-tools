import { deMonatsstundenBerechnenFaqs } from "@/components/localized-tools/de/monatsstunden-berechnen/faq";

export const deMonatsstundenBerechnen = {
  slug: "monatsstunden-berechnen",
  translationKey: "monatsstunden-berechnen",
  title: "Monatsstunden Arbeitszeit Rechner",
  description: "Monatsstunden berechnen für jedes Bundesland: Ermittle exakte Arbeitstage, Netto-Arbeitszeit, Pausen, Urlaubstage und Feiertage im Kalender.",
  isFree: true,
  seoConfig: {
    metaTitle: "Monatsstunden berechnen – Arbeitszeit & Feiertage Rechner",
    metaDescription: "Monatsstunden berechnen für jedes Bundesland: Ermittle exakte Arbeitstage, Netto-Arbeitszeit, Pausen, Urlaubstage und Feiertage im Kalender.",
    keywords: [
      "zeitrechner arbeitszeit",
      "monatsstunden berechnen"
    ],
    h1Title: "Monatsstunden berechnen – Exakte Arbeitszeit im Monat",
    faqs: deMonatsstundenBerechnenFaqs,
  },
  load: () => import("@/components/localized-tools/de/monatsstunden-berechnen"),
};
