import { noBmiKalkulatorKvinneFaqs } from "@/components/localized-tools/no/bmi-kalkulator-kvinne/faq";

export const noBmiKalkulatorKvinne = {
  slug: "bmi-kalkulator-kvinne",
  translationKey: "bmi-kalkulator-kvinne",
  title: "BMI kalkulator kvinne",
  description: "Automatisk BMI kalkulator kvinne med alder, høyde og vekt, sunt vektområde, vektforskjell og aldersbasert tolkning.",
  isFree: true,
  seoConfig: {
    metaTitle: "BMI kalkulator kvinne – Gratis KMI-kalkulator for kvinner",
    metaDescription: "Beregn din BMI med vår gratis BMI kalkulator kvinne. Få aldersbasert tolkning, sunt vektområde, vektforskjell og graviditetsmerknad umiddelbart.",
    keywords: [
      "bmi kalkulator kvinne",
    ],
    h1Title: "BMI kalkulator kvinne – Gratis KMI-kalkulator for kvinner",
    faqs: noBmiKalkulatorKvinneFaqs,
  },
  load: () => import("@/components/localized-tools/no/bmi-kalkulator-kvinne"),
};
