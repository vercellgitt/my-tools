import { deRenteBruttoNettoRechnerFaqs } from "@/components/localized-tools/de/rente-brutto-netto-rechner/faq";

export const deRenteBruttoNettoRechner = {
  slug: "rente-brutto-netto-rechner",
  translationKey: "rente-brutto-netto-rechner",
  title: "Rente Brutto Netto Rechner",
  description: "Kostenloser Rente Brutto Netto Rechner & Pensionsrechner. Berechnen Sie Ihre Netto-Rente nach Abzug von Steuern, KVdR und Pflegeversicherung.",
  isFree: true,
  seoConfig: {
    metaTitle: "Rente Brutto Netto Rechner – Netto-Rente berechnen",
    metaDescription: "Kostenloser Rente Brutto Netto Rechner & Pensionsrechner. Berechnen Sie Ihre Netto-Rente nach Abzug von Steuern, KVdR und Pflegeversicherung.",
    keywords: [
      "rente brutto netto rechner",
      "pensionsrechner brutto netto",
      "rentenrechner netto brutto",
      "brutto netto rentenrechner",
    ],
    h1Title: "Rente Brutto Netto Rechner – Netto-Rente & Pension berechnen",
    faqs: deRenteBruttoNettoRechnerFaqs,
  },
  load: () => import("@/components/localized-tools/de/rente-brutto-netto-rechner"),
};
