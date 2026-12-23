import { deBruttoNettoRechnerFaqs } from "@/components/localized-tools/de/brutto-netto-rechner/faq";

export const deBruttoNettoRechner = {
  slug: "brutto-netto-rechner",
  translationKey: "brutto-netto-rechner",
  title: "Brutto Netto Rechner",
  description: "Kostenloser Brutto Netto Rechner 2026 für Deutschland. Berechne dein Nettogehalt mit Steuerklasse, Bundesland, Kirchensteuer und Sozialabgaben.",
  isFree: true,
  seoConfig: {
    metaTitle: "Brutto Netto Rechner 2026 – Gehalt online berechnen",
    metaDescription: "Kostenloser Brutto Netto Rechner 2026 für Deutschland. Berechne dein Nettogehalt mit Steuerklasse, Bundesland, Kirchensteuer und Sozialabgaben.",
    keywords: [
      "netto gehalt",
      "lohn gehalt rechner",
      "brutto und netto rechner",
      "brutto netto rechnen",
      "berechnung lohn",
      "brutto netto lohn rechner",
      "gehalt netto brutto",
      "brutto gehalt ausrechnen",
      "rechner gehalt brutto netto",
      "berechnung nettoeinkommen",
      "netto zu brutto lohnrechner",
      "rechner nettogehalt",
      "netto vom brutto rechner",
      "einkommen netto",
      "brutto in nettolohn umrechnen",
      "brutto lohn ausrechnen",
      "brutto netto steuer rechner",
      "netto in brutto rechnen",
      "gehalt brutto",
      "gehälter berechnen"
    ],
    h1Title: "Brutto Netto Rechner – Dein Nettogehalt automatisch berechnen",
    faqs: deBruttoNettoRechnerFaqs,
  },
  load: () => import("@/components/localized-tools/de/brutto-netto-rechner"),
};
