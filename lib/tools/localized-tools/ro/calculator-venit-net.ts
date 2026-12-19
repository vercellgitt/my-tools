import { calculatorVenitNetFaqs } from "@/components/localized-tools/ro/calculator-venit-net/faq";

export const calculatorVenitNet = {
  slug: "calculator-venit-net",
  translationKey: "calculator-venit-net",
  title: "Calculator Venit Net Lunar și Anual 2026",
  description: "Calculator venit net în RON. Calculează venitul impozabil, contribuțiile sociale, impozitul și venitul net lunar și anual.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculator Venit Net 2026 – Contribuții & Impozit RON",
    metaDescription: "Calculator venit net în RON. Calculează venitul impozabil, contribuțiile sociale, impozitul și venitul net lunar și anual.",
    keywords: [
      "calculator venit net"
    ],
    h1Title: "Calculator Venit Net – Calcul Lunar și Anual RON",
    faqs: calculatorVenitNetFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calculator-venit-net"),
};
