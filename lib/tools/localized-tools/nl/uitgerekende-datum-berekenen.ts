import { nlZwangerschapUitgerekendeDatumFaqs } from "@/components/localized-tools/nl/uitgerekende-datum-berekenen/faq";

export const nlZwangerschapUitgerekendeDatumTool = {
  slug: "uitgerekende-datum-berekenen",
  translationKey: "date-and-time-calculator",
  title: "Uitgerekende datum berekenen",
  description: "Bereken direct je uitgerekende datum en bevallingsdatum op basis van laatste menstruatie, conceptie of echo. Gratis, snel en nauwkeurig online rekenen.",
  isFree: true,
  seoConfig: {
    metaTitle: "Uitgerekende datum berekenen – Zwangerschap berekenen online",
    metaDescription: "Bereken direct je uitgerekende datum en bevallingsdatum op basis van laatste menstruatie, conceptie of echo. Gratis, snel en nauwkeurig online rekenen.",
    keywords: [
      "uitgerekende datum berekenen",
      "zwangerschap berekenen",
      "bevallingsdatum berekenen",
      "wanneer uitgerekend",
      "uitgerekende datum",
      "bevallingsdag berekenen",
      "bevallingsdatum bereken",
      "datum uitgerekend",
      "zwangerschapberekenen",
      "wanneer ben ik uitgerekend",
      "uitrekenen bevallingsdatum",
      "uitgerekende datum zwangerschap"
],
    h1Title: "Uitgerekende datum berekenen – Zwangerschap & bevalling",
    faqs: nlZwangerschapUitgerekendeDatumFaqs,
  },
  load: () => import("@/components/localized-tools/nl/uitgerekende-datum-berekenen"),
};
