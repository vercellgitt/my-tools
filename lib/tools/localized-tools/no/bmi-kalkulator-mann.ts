import { noBmiKalkulatorMannFaqs } from "@/components/localized-tools/no/bmi-kalkulator-mann/faq";

export const noBmiKalkulatorMann = {
  slug: "bmi-kalkulator-mann",
  translationKey: "bmi-kalkulator-mann",
  title: "BMI kalkulator mann",
  description: "Automatisk BMI kalkulator mann med alder, høyde, vekt og valgfri livvidde for livvidde-til-høyde-ratio og muskelmassemerknad.",
  isFree: true,
  seoConfig: {
    metaTitle: "BMI kalkulator mann – KMI og livvidde-til-høyde-ratio",
    metaDescription: "Bruk vår gratis BMI kalkulator mann for rask KMI-beregning. Legg inn livvidde for livvidde-til-høyde-ratio, sunt vektområde og muskelmassemerknad.",
    keywords: [
      "bmi kalkulator mann",
    ],
    h1Title: "BMI kalkulator mann – KMI og livvidde-til-høyde-ratio",
    faqs: noBmiKalkulatorMannFaqs,
  },
  load: () => import("@/components/localized-tools/no/bmi-kalkulator-mann"),
};
