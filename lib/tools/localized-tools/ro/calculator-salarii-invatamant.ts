import { calculatorSalariiInvatamantFaqs } from "@/components/localized-tools/ro/calculator-salarii-invatamant/faq";

export const calculatorSalariiInvatamant = {
  slug: "calculator-salarii-invatamant",
  translationKey: "calculator-salarii-invatamant",
  title: "Calculator Salarii Învățământ 2026 – Profesori",
  description: "Calculator salarii invatamant pentru cadre didactice. Calculează salariul brut, sporul de vechime, gradația și venitul net.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculator Salarii Invatamant 2026 – Spor Vechime & Net",
    metaDescription: "Calculator salarii invatamant pentru cadre didactice. Calculează salariul brut, sporul de vechime, gradația și venitul net.",
    keywords: [
      "calculator salarii invatamant",
      "calculator salariu profesor",
      "calculator salarii învățământ"
    ],
    h1Title: "Calculator Salarii Învățământ – Brut și Net Cadre Didactice",
    faqs: calculatorSalariiInvatamantFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calculator-salarii-invatamant"),
};
