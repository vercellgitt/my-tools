import { svCalculatorFaqs } from "@/components/localized-tools/sv/tidkalkylator/faq";

export const svTidkalkylator = {
  slug: "tidkalkylator",
  translationKey: "time-calculator",
  title: "Tidkalkylator",
  description: "Med denna tidkalkylator kan du snabbt räkna timmar och minuter samt sekunder med automatisk beräkning. Välj addition eller subtraktion och få resultat direkt utan knapp.",
  isFree: true,
  seoConfig: {
    metaTitle: "Tidkalkylator – Räkna timmar och minuter online gratis",
    metaDescription: "Använd vår tidkalkylator för att räkna timmar och minuter samt sekunder snabbt. Automatisk addition och subtraktion utan knapp med tydlig varning vid fel.",
    keywords: [
      "tid kalkylator",
      "tidkalkylator",
      "räkna timmar och minuter"
    ],
    h1Title: "Tidkalkylator – Räkna timmar och minuter automatiskt",
    faqs: svCalculatorFaqs,
  },
  load: () => import("@/components/localized-tools/sv/tidkalkylator"),
};
