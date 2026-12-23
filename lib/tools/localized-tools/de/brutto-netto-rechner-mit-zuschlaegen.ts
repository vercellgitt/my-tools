import { deBruttoNettoMitZuschlaegenFaqs } from "@/components/localized-tools/de/brutto-netto-rechner-mit-zuschlaegen/faq";

export const deBruttoNettoMitZuschlaegen = {
  slug: "brutto-netto-rechner-mit-zuschlaegen",
  translationKey: "brutto-netto-rechner-mit-zuschlaegen",
  title: "Brutto Netto Rechner mit Zuschlägen",
  description: "Berechne steuerfreie und steuerpflichtige Zuschläge für Nacht-, Sonntags- und Feiertagsarbeit sowie dein Gesamtnetto live online.",
  isFree: true,
  seoConfig: {
    metaTitle: "Brutto Netto Rechner mit Zuschlägen – Nacht & Sonntag",
    metaDescription: "Berechne steuerfreie und steuerpflichtige Zuschläge für Nacht-, Sonntags- und Feiertagsarbeit sowie dein Gesamtnetto live online.",
    keywords: [
      "brutto netto rechner mit zuschlägen"
    ],
    h1Title: "Brutto Netto Rechner mit Zuschlägen – Netto inkl. Zulagen",
    faqs: deBruttoNettoMitZuschlaegenFaqs,
  },
  load: () => import("@/components/localized-tools/de/brutto-netto-rechner-mit-zuschlaegen"),
};
