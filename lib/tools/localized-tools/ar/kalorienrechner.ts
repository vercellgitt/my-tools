import { arCalorieCalculatorFaqs } from "@/components/localized-tools/ar/kalorienrechner/faq";

export const arCalorieCalculator = {
  slug: "calorie-calculator",
  title: "حاسبة السعرات الحرارية",
  description: "احسب احتياجك اليومي من السعرات الحرارية للتخسيس أو الثبات أو زيادة الوزن مع مؤشر كتلة الجسم.",
  isFree: true,
  seoConfig: {
    metaTitle: "حاسبة السعرات الحرارية مجاني فوري أونلاين | للتخسيس والدايت",
    metaDescription: "احسب السعرات الحرارية للجسم لإنقاص الوزن والتخسيس مجاناً وفورياً أونلاين مع خطة يومية واضحة ونتائج فورية.",
    keywords: [
    "حاسبة السعرات الحراريه",
    "حساب السعرات الحرارية للجسم لإنقاص الوزن",
    "كيفية حساب السعرات الحرارية للتخسيس",
    "حاسبه السعرات",
    "احسب سعراتي الحرارية",
    "احسب سعرات حرارية",
    "حاسبه السعرات الحراريه للجسم",
    "حساب السعرات الحرارية للجسم لانقاص الوزن",
    "كالوري دايت",
    "حساب سعرات حرارية"
    ],
    h1Title: "حاسبة السعرات الحرارية للجسم لإنقاص الوزن مجاناً وفورياً أونلاين",
    faqs: arCalorieCalculatorFaqs,
  },
  load: () => import("@/components/localized-tools/ar/kalorienrechner"),
};
