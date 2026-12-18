import { teachersRetirementCalculatorFaqs } from "@/components/localized-tools/ar/teachers-retirement-calculator/faq";

export const arTeachersRetirementCalculator = {
  slug: "teachers-retirement-calculator",
  translationKey: "teachers-retirement-calculator",
  title: "حاسبة تقاعد المعلمين",
  description:
    "احسب الخدمة التعليمية والوقت المتبقي والمعاش الشهري والسنوي التقديري وحالة الأهلية وتفاصيل المعاش تلقائيًا.",
  isFree: true,
  seoConfig: {
    metaTitle: "حاسبة تقاعد المعلمين — حساب الخدمة والمعاش تلقائيًا",
    metaDescription:
      "استخدم حاسبة تقاعد المعلمين لحساب إجمالي سنوات الخدمة والوقت المتبقي والمعاش التقديري وحالة الأهلية بسهولة.",
    keywords: [
      "حاسبة تقاعد المعلمين",
    ],
    h1Title: "حاسبة تقاعد المعلمين — حساب الخدمة التعليمية والمعاش التقديري تلقائيًا",
    faqs: teachersRetirementCalculatorFaqs,
  },
  load: () => import("@/components/localized-tools/ar/teachers-retirement-calculator"),
};
