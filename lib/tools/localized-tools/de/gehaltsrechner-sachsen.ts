import { deGehaltsrechnerSachsenFaqs } from "@/components/localized-tools/de/gehaltsrechner-sachsen/faq";

export const deGehaltsrechnerSachsen = {
  slug: "gehaltsrechner-sachsen",
  translationKey: "gehaltsrechner-sachsen",
  title: "Gehaltsrechner Sachsen",
  description: "Spezieller Gehaltsrechner Sachsen: Berechne dein Nettogehalt mit den besonderen Sätzen der Pflegeversicherung für Arbeitnehmer und Arbeitgeber.",
  isFree: true,
  seoConfig: {
    metaTitle: "Gehaltsrechner Sachsen 2026 – Netto & Pflegeversicherung",
    metaDescription: "Spezieller Gehaltsrechner Sachsen: Berechne dein Nettogehalt mit den besonderen Sätzen der Pflegeversicherung für Arbeitnehmer und Arbeitgeber.",
    keywords: [
      "gehaltsrechner sachsen"
    ],
    h1Title: "Gehaltsrechner Sachsen – Nettogehalt mit Sachsen-Regeln",
    faqs: deGehaltsrechnerSachsenFaqs,
  },
  load: () => import("@/components/localized-tools/de/gehaltsrechner-sachsen"),
};
