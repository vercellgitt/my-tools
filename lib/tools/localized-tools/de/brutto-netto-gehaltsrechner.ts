import { deBruttoNettoGehaltsrechnerFaqs } from "@/components/localized-tools/de/brutto-netto-gehaltsrechner/faq";

export const deBruttoNettoGehaltsrechner = {
  slug: "brutto-netto-gehaltsrechner",
  translationKey: "brutto-netto-gehaltsrechner",
  title: "Brutto Netto Gehaltsrechner",
  description: "Kostenloser Brutto Netto Gehaltsrechner 2026 & 2027. Berechnen Sie Ihr Nettogehalt, Steuern und Sozialabgaben sofort automatisch und ohne Anmeldung.",
  isFree: true,
  seoConfig: {
    metaTitle: "Brutto Netto Gehaltsrechner 2026 – Gehalt berechnen",
    metaDescription: "Kostenloser Brutto Netto Gehaltsrechner 2026 & 2027. Berechnen Sie Ihr Nettogehalt, Steuern und Sozialabgaben sofort automatisch und ohne Anmeldung.",
    keywords: [
      "brutto netto rechner",
      "netto brutto rechner",
      "gehaltsrechner",
      "lohnrechner",
      "brutto zu netto rechner",
      "nettolohnrechner",
    ],
    h1Title: "Brutto Netto Gehaltsrechner – Nettogehalt sofort berechnen",
    faqs: deBruttoNettoGehaltsrechnerFaqs,
  },
  load: () => import("@/components/localized-tools/de/brutto-netto-gehaltsrechner"),
};
