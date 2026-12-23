import { deBruttoNettoWerkstudentFaqs } from "@/components/localized-tools/de/brutto-netto-rechner-werkstudent/faq";

export const deBruttoNettoWerkstudent = {
  slug: "brutto-netto-rechner-werkstudent",
  translationKey: "brutto-netto-rechner-werkstudent",
  title: "Werkstudent Brutto Netto Rechner",
  description: "Kostenloser Brutto Netto Rechner Werkstudent: Berechne Monatsnetto, Rentenversicherung, Lohnsteuer und prüfe automatisch die 20-Stunden-Regel.",
  isFree: true,
  seoConfig: {
    metaTitle: "Brutto Netto Rechner Werkstudent 2026 – 20-Stunden-Regel",
    metaDescription: "Kostenloser Brutto Netto Rechner Werkstudent: Berechne Monatsnetto, Rentenversicherung, Lohnsteuer und prüfe automatisch die 20-Stunden-Regel.",
    keywords: [
      "brutto netto rechner werkstudent"
    ],
    h1Title: "Brutto Netto Rechner Werkstudent – Netto & Abzüge berechnen",
    faqs: deBruttoNettoWerkstudentFaqs,
  },
  load: () => import("@/components/localized-tools/de/brutto-netto-rechner-werkstudent"),
};
