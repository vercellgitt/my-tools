import { roCalculatorZileFaqs } from "@/components/localized-tools/ro/calculator-zile-calendaristice/faq";

export const roCalculatorZile = {
  slug: "calculator-zile-calendaristice",
  translationKey: "days-calculator",
  title: "Calculator Zile Calendaristice",
  description: "Calculează rapid diferența de zile între două date calendaristice, inclusiv zilele lucrătoare, weekendurile și opțiunea de a adăuga sau scădea zile dintr-o dată.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculator Zile Calendaristice Online – Numărător Zile Rapid",
    metaDescription: "Folosește acest calculator zile și calculator de zile online pentru a afla numărul exact de zile calendaristice și lucrătoare dintre două date. Gratuit și precis.",
    keywords: [
      "calculator zile",
      "calculator de zile",
      "calculator zi",
      "calculator zile calendaristice",
      "numarator zile"
],
    h1Title: "Calculator Zile Calendaristice – Numărător Zile Exact între Două Date",
    faqs: roCalculatorZileFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calculator-zile-calendaristice"),
};
