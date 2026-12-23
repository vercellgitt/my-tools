import { deTeilzeitGehaltRechnerFaqs } from "@/components/localized-tools/de/teilzeit-gehalt-rechner/faq";

export const deTeilzeitGehaltRechner = {
  slug: "teilzeit-gehalt-rechner",
  translationKey: "teilzeit-gehalt-rechner",
  title: "Teilzeit Gehaltsrechner",
  description: "Mit dem Teilzeit Gehalt Rechner ermittelst du sofort dein anteiliges Brutto- und Nettogehalt bei reduzierten Wochenstunden im Vergleich zur Vollzeit.",
  isFree: true,
  seoConfig: {
    metaTitle: "Teilzeit Gehalt Rechner – Anteiliges Gehalt berechnen",
    metaDescription: "Mit dem Teilzeit Gehalt Rechner ermittelst du sofort dein anteiliges Brutto- und Nettogehalt bei reduzierten Wochenstunden im Vergleich zur Vollzeit.",
    keywords: [
      "gehalt teilzeit berechnen",
      "brutto netto rechner für teilzeit",
      "gehalt berechnen teilzeit",
      "teilzeit gehalt rechner",
      "berechnung anteiliges gehalt",
      "berechnung gehalt teilzeit",
      "berechnung teilzeit gehalt",
      "gehalt bei teilzeit berechnen"
    ],
    h1Title: "Teilzeit Gehalt Rechner – Anteiliges Brutto & Netto berechnen",
    faqs: deTeilzeitGehaltRechnerFaqs,
  },
  load: () => import("@/components/localized-tools/de/teilzeit-gehalt-rechner"),
};
