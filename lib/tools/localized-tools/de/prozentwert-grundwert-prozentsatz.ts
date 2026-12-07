import { deProzentwertGrundwertProzentsatzFaqs } from "@/components/localized-tools/de/prozentwert-grundwert-prozentsatz/faq";

export const deProzentwertGrundwertProzentsatz = {
  slug: "prozentwert-grundwert-prozentsatz",
  translationKey: "prozentwert-grundwert-prozentsatz",
  title: "Prozentwert, Grundwert und Prozentsatz",
  description: "Berechne Prozentwert, Grundwert oder Prozentsatz mit den passenden Formeln.",
  isFree: true,
  seoConfig: {
    metaTitle: "Prozentwert, Grundwert und Prozentsatz online berechnen | Kostenloser Rechner",
    metaDescription: "Berechne Prozentwert, Grundwert oder Prozentsatz mit den passenden Formeln. Kostenlos, direkt im Browser und ohne Registrierung.",
    keywords: [
      "prozentwert",
      "prozentwert grundwert prozentsatz",
      "prozentwert prozentsatz grundwert",
      "grundwert prozentsatz prozentwert",
      "grundwert prozentwert prozentsatz",
      "prozentsatz"
],
    h1Title: "Prozentwert, Grundwert und Prozentsatz",
    faqs: deProzentwertGrundwertProzentsatzFaqs,
  },
  load: () => import("@/components/localized-tools/de/prozentwert-grundwert-prozentsatz"),
};
