import { deKirchensteuerProzentFaqs } from "@/components/localized-tools/de/kirchensteuer-prozent/faq";

export const deKirchensteuerProzent = {
  slug: "kirchensteuer-prozent",
  translationKey: "kirchensteuer-prozent",
  title: "Kirchensteuer Rechner",
  description: "Schätze die Kirchensteuer anhand der eingegebenen Bemessungsgrundlage und des Steuersatzes.",
  isFree: true,
  seoConfig: {
    metaTitle: "Kirchensteuer Rechner online berechnen | Kostenloser Rechner",
    metaDescription: "Schätze die Kirchensteuer anhand der eingegebenen Bemessungsgrundlage und des Steuersatzes. Kostenlos, direkt im Browser und ohne Registrierung.",
    keywords: [
      "kirchensteuer prozent"
],
    h1Title: "Kirchensteuer Rechner",
    faqs: deKirchensteuerProzentFaqs,
  },
  load: () => import("@/components/localized-tools/de/kirchensteuer-prozent"),
};
