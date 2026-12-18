import { deGehaltsrechnerOffentlicherDienstFaqs } from "@/components/localized-tools/de/gehaltsrechner-offentlicher-dienst/faq";

export const deGehaltsrechnerOffentlicherDienst = {
  slug: "gehaltsrechner-offentlicher-dienst",
  translationKey: "gehaltsrechner-offentlicher-dienst",
  title: "Gehaltsrechner Öffentlicher Dienst",
  description: "Aktueller Gehaltsrechner öffentlicher Dienst für TVöD Bund, VKA, SuE, Pflege und TV-L. Berechnen Sie Entgeltgruppen E1–E15 Brutto & Netto.",
  isFree: true,
  seoConfig: {
    metaTitle: "Gehaltsrechner Öffentlicher Dienst – TVöD & TV-L",
    metaDescription: "Aktueller Gehaltsrechner öffentlicher Dienst für TVöD Bund, VKA, SuE, Pflege und TV-L. Berechnen Sie Entgeltgruppen E1–E15 Brutto & Netto.",
    keywords: [
      "gehaltsrechner öffentlicher dienst",
      "gehälter öffentlicher dienst",
      "tvöd rechner",
      "tv-l rechner",
    ],
    h1Title: "Gehaltsrechner Öffentlicher Dienst – TVöD & TV-L Rechner",
    faqs: deGehaltsrechnerOffentlicherDienstFaqs,
  },
  load: () => import("@/components/localized-tools/de/gehaltsrechner-offentlicher-dienst"),
};
