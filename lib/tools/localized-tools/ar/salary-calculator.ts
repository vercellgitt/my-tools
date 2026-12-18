import { salaryCalculatorFaqs } from "@/components/localized-tools/ar/salary-calculator/faq";

export const arSalaryCalculator = {
  slug: "salary-calculator",
  translationKey: "salary-calculator",
  title: "حاسبة الراتب",
  description:
    "احسب الراتب الإجمالي وصافي الراتب والراتب اليومي والساعي والسنوي تلقائيًا مع البدلات والخصومات والتأمينات الاجتماعية.",
  isFree: true,
  seoConfig: {
    metaTitle: "حاسبة الراتب الفورية — حساب الراتب الصافي والإجمالي",
    metaDescription:
      "استخدم حاسبة الراتب لحساب الراتب الإجمالي وصافي الراتب والبدلات والخصومات والتأمينات الاجتماعية تلقائيًا وبسرعة عالية.",
    keywords: [
      "حاسبة الراتب",
      "حساب الراتب",
    ],
    h1Title: "حاسبة الراتب الفورية — حساب الراتب الإجمالي والصافي والتأمينات بدقة",
    faqs: salaryCalculatorFaqs,
  },
  load: () => import("@/components/localized-tools/ar/salary-calculator"),
};
