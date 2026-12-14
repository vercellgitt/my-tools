import { roCalculatorAniLuniZileFaqs } from "@/components/localized-tools/ro/calculator-ani-luni-zile/faq";

export const roCalculatorAniLuniZile = {
  slug: "calculator-ani-luni-zile",
  translationKey: "years-months-days-calculator",
  title: "Calculator Ani, Luni și Zile",
  description: "Transformă intervalul dintre două date în ani, luni și zile exacte. Ideal pentru calculul vechimii în muncă, duratei contractelor sau vârstei exacte.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculator Ani, Luni și Zile – Durata Exactă între Două Date",
    metaDescription: "Află durata exactă în ani, luni și zile dintre două date calendaristice cu ajutorul acestui calculator ani luni zile gratuit, precis și ușor de utilizat.",
    keywords: [
      "calculator ani luni zile",
      "calcul ani luni zile",
      "diferenta date ani luni zile",
      "calculator vechime ani luni zile",
      "durata exacta ani luni zile"
],
    h1Title: "Calculator Ani, Luni și Zile – Calculează Durata Exactă Online",
    faqs: roCalculatorAniLuniZileFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calculator-ani-luni-zile"),
};
