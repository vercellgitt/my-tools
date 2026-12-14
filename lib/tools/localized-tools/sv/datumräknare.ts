import { svCalculatorFaqs } from "@/components/localized-tools/sv/datumräknare/faq";

export const svDatumraknare = {
  slug: "datumraknare",
  translationKey: "date-calculator",
  title: "Datumräknare",
  description: "Denna datumräknare hjälper dig att räkna dagar och ta reda på antal dagar mellan datum på millisekunder. Lägg till eller dra ifrån dagar med automatisk uppdatering.",
  isFree: true,
  seoConfig: {
    metaTitle: "Datumräknare – Räkna dagar och antal dagar mellan datum",
    metaDescription: "Smart datumräknare för att räkna dagar och antal dagar mellan datum. Lägg till eller dra ifrån dagar automatiskt med slutdagstillval och direkt varning.",
    keywords: [
      "räkna dagar",
      "antal dagar mellan datum",
      "datumräknare"
    ],
    h1Title: "Datumräknare – Räkna dagar och antal dagar mellan datum",
    faqs: svCalculatorFaqs,
  },
  load: () => import("@/components/localized-tools/sv/datumräknare"),
};
