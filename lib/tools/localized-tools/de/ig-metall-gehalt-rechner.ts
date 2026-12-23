import { deIgMetallGehaltRechnerFaqs } from "@/components/localized-tools/de/ig-metall-gehalt-rechner/faq";

export const deIgMetallGehaltRechner = {
  slug: "ig-metall-gehalt-rechner",
  translationKey: "ig-metall-gehalt-rechner",
  title: "IG Metall Gehalt Rechner",
  description: "Mit dem IG Metall Gehalt Rechner berechnest du Tarifgrundgehalt, Leistungszulage, Urlaubs- und Weihnachtsgeld für 35- und 40-Stunden-Wochen.",
  isFree: true,
  seoConfig: {
    metaTitle: "IG Metall Gehalt Rechner 2026 – Tarif & Entgeltgruppen",
    metaDescription: "Mit dem IG Metall Gehalt Rechner berechnest du Tarifgrundgehalt, Leistungszulage, Urlaubs- und Weihnachtsgeld für 35- und 40-Stunden-Wochen.",
    keywords: [
      "ig metall gehalt rechner"
    ],
    h1Title: "IG Metall Gehalt Rechner – Tarifgehalt & Zulagen berechnen",
    faqs: deIgMetallGehaltRechnerFaqs,
  },
  load: () => import("@/components/localized-tools/de/ig-metall-gehalt-rechner"),
};
