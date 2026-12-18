import { deMehrwertsteuerRechnerFaqs } from "@/components/localized-tools/de/mehrwertsteuer-rechner/faq";

export const deMehrwertsteuerRechner = {
  slug: "mehrwertsteuer-rechner",
  translationKey: "mehrwertsteuer-rechner",
  title: "Mehrwertsteuer Rechner",
  description: "Kostenloser Mehrwertsteuer Rechner für Deutschland. Rechnen Sie Brutto zu Netto und Netto zu Brutto mit 19%, 7% oder eigenem Steuersatz um.",
  isFree: true,
  seoConfig: {
    metaTitle: "Mehrwertsteuer Rechner – MwSt 7% & 19% berechnen",
    metaDescription: "Kostenloser Mehrwertsteuer Rechner für Deutschland. Rechnen Sie Brutto zu Netto und Netto zu Brutto mit 19%, 7% oder eigenem Steuersatz um.",
    keywords: [
      "mehrwertsteuer rechner",
      "mwst rechner",
      "umsatzsteuer berechnen",
      "brutto netto mwst",
    ],
    h1Title: "Mehrwertsteuer Rechner – MwSt 7%, 19% & Umsatzsteuer",
    faqs: deMehrwertsteuerRechnerFaqs,
  },
  load: () => import("@/components/localized-tools/de/mehrwertsteuer-rechner"),
};
