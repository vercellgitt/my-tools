import { earlyRetirementCalculatorFaqs } from "@/components/localized-tools/ar/early-retirement-calculator/faq";

export const arEarlyRetirementCalculator = {
  slug: "early-retirement-calculator",
  translationKey: "early-retirement-calculator",
  title: "حاسبة التقاعد المبكر",
  description:
    "احسب العمر الحالي وإجمالي سنوات الخدمة والوقت المتبقي للتقاعد والمعاش الشهري والسنوي التقديري تلقائيًا.",
  isFree: true,
  seoConfig: {
    metaTitle: "حاسبة التقاعد المبكر — تقدير الخدمة والمعاش تلقائيًا",
    metaDescription:
      "استخدم حاسبة التقاعد المبكر لحساب العمر والخدمة والوقت المتبقي والمعاش التقديري وحالة الأهلية فورًا وبوضوح.",
    keywords: [
      "حاسبة التقاعد المبكر",
    ],
    h1Title: "حاسبة التقاعد المبكر — تقدير العمر والخدمة والمعاش التقاعدي تلقائيًا",
    faqs: earlyRetirementCalculatorFaqs,
  },
  load: () => import("@/components/localized-tools/ar/early-retirement-calculator"),
};
