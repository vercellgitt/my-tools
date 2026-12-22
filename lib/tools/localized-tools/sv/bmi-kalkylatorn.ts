// lib/tools/localized-tools/sv/bmi-kalkylatorn.ts
import { svBmiCalculatorFaqs } from "@/components/localized-tools/sv/bmi-kalkylatorn/faq";

export const svBmiCalculator = {
  slug: "bmi-kalkylatorn",
  translationKey: "bmi-kalkylatorn",
  title: "BMI-kalkylatorn – Avancerad BMI-kalkylator",
  description:
    "Räkna ut BMI, kroppsfettprocent, BMR och TDEE automatiskt i realtid med stöd för cm, m, ft/in, kg, lbs och stone. Gratis och klientsides.",
  isFree: true,
  seoConfig: {
    metaTitle: "BMI-kalkylatorn – Räkna ut BMI och kroppsfett online gratis",
    metaDescription:
      "Använd vår BMI-kalkylatorn för att räkna ut BMI, kroppsfett, BMR och TDEE. BMI-kalkylatorn ger automatiska resultat med stöd för flera enheter direkt.",
    keywords: [
      "BMI-kalkylatorn",
      "BMI kalkylator",
      "Avancerad BMI-kalkylator",
      "räkna ut BMI",
      "BMI-räknare",
      "BMI-kalkylator online",
      "BMI-tabell för vuxna",
      "BMI för kvinnor och män",
      "BMI för barn och ungdomar",
      "kroppsfettprocent",
      "BMI och kroppsfett",
      "BMR",
      "TDEE",
    ],
    h1Title: "BMI-kalkylatorn – Avancerad BMI-kalkylator online",
    faqs: svBmiCalculatorFaqs,
  },
  load: () => import("@/components/localized-tools/sv/bmi-kalkylatorn"),
};