import { deAkBruttoNettoRechnerFaqs } from "@/components/localized-tools/de/ak-brutto-netto-rechner/faq";

export const deAkBruttoNettoRechner = {
  slug: "ak-brutto-netto-rechner",
  translationKey: "ak-brutto-netto-rechner",
  title: "Österreich AK Brutto Netto Rechner",
  description: "Österreich AK Brutto Netto Rechner mit 13. und 14. Gehalt, Familienbonus Plus, Pendlerpauschale, Lohnsteuer und Sozialversicherung.",
  isFree: true,
  seoConfig: {
    metaTitle: "AK Brutto Netto Rechner Österreich – 13. & 14. Gehalt",
    metaDescription: "Österreich AK Brutto Netto Rechner mit 13. und 14. Gehalt, Familienbonus Plus, Pendlerpauschale, Lohnsteuer und Sozialversicherung.",
    keywords: [
      "ak brutto netto rechner",
      "ak netto brutto rechner",
      "brutto netto rechner ak",
      "brutto netto österreich",
    ],
    h1Title: "AK Brutto Netto Rechner Österreich – Gehalt inkl. Sonderzahlungen",
    faqs: deAkBruttoNettoRechnerFaqs,
  },
  load: () => import("@/components/localized-tools/de/ak-brutto-netto-rechner"),
};
