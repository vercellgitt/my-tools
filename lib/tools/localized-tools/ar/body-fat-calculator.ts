import { arBodyFatCalculatorFaqs } from "@/components/localized-tools/ar/Body Fat Calculator/faq";

export const arBodyFatCalculator = {
  slug: "body-fat-calculator",
  title: "حساب نسبة الدهون في الجسم",
  description: "احسب نسبة الدهون في الجسم بدقة مع مؤشر كتلة الجسم والوزن المثالي ومقدار التغيير المطلوب.",
  isFree: true,
  seoConfig: {
    metaTitle: "حساب نسبة الدهون في الجسم مجاني فوري أونلاين | حاسبة الدهون",
    metaDescription: "احسب نسبة الدهون في الجسم مجاناً وفورياً أونلاين بدقة مع معرفة الفئة الصحية والوزن المثالي خطوة بخطوة.",
    keywords: [
    "حساب نسبة الدهون في الجسم"
    ],
    h1Title: "حساب نسبة الدهون في الجسم مجاناً وفورياً أونلاين",
    faqs: arBodyFatCalculatorFaqs,
  },
  load: () => import("@/components/localized-tools/ar/Body Fat Calculator"),
};
