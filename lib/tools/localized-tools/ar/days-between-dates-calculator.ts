import { arDaysBetweenDatesCalculatorFaqs } from "@/components/localized-tools/ar/days-between-dates-calculator/faq";

export const arDaysBetweenDatesCalculator = {
  slug: "days-between-dates-calculator",
  translationKey: "days-between-dates-calculator",
  title: "حساب عدد الأيام بين تاريخين",
  description:
    "احسب عدد الأيام بين تاريخين بدقة فورية مع تفاصيل السنوات والأشهر والأسابيع وأيام العمل والساعات مجاناً.",
  isFree: true,
  seoConfig: {
    metaTitle: "حساب عدد الأيام بين تاريخين بدقة | أداة مجانية وسريعة",
    metaDescription:
      "احسب عدد الأيام بين تاريخين بسهولة وسرعة مع معرفة أيام العمل والأسابيع والسنوات والساعات وتفاصيل التاريخين مجاناً عبر الإنترنت.",
    keywords: [
      "حساب عدد الأيام بين تاريخين",
      "حاسبة الأيام بين تاريخين",
      "حساب الفرق بين تاريخين بالأيام",
      "حساب أيام العمل بين تاريخين",
    ],
    h1Title: "حساب عدد الأيام بين تاريخين بدقة وسرعة",
    faqs: arDaysBetweenDatesCalculatorFaqs,
  },
  load: () =>
    import("@/components/localized-tools/ar/days-between-dates-calculator"),
};
