import { svCalculatorFaqs } from "@/components/localized-tools/sv/räkna-arbetstimmar/faq";

export const svRaknaArbetstimmar = {
  slug: "rakna-arbetstimmar",
  translationKey: "working-hours-calculator",
  title: "Arbetstid Kalkylator",
  description: "Med denna kalkylator kan du räkna arbetstimmar, räkna timmar jobb och räkna ut arbetstid för enskilda eller flera arbetspass med rastavdrag och automatiskt resultat.",
  isFree: true,
  seoConfig: {
    metaTitle: "Räkna arbetstimmar – Arbetstid kalkylator för jobb",
    metaDescription: "Räkna arbetstimmar och räkna timmar jobb enkelt med automatisk rastavdrag och flera arbetspass. Få räkna ut arbetstid och total tid direkt i webbläsaren.",
    keywords: [
      "räkna timmar jobb",
      "räkna arbetstimmar",
      "räkna ut arbetstid",
      "räkna ut timmar",
      "räkna timmar"
    ],
    h1Title: "Arbetstid Kalkylator – Räkna arbetstimmar och timmar jobb",
    faqs: svCalculatorFaqs,
  },
  load: () => import("@/components/localized-tools/sv/räkna-arbetstimmar"),
};
