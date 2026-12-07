import { arProteinCarbsFatCalculatorFaqs } from "@/components/localized-tools/ar/Protein, Carbs-Fat Calculator/faq";

export const arProteinCarbsFatCalculator = {
  slug: "protein-carbs-fat-calculator",
  title: "حاسبة احتياج الجسم من البروتين والكارب والدهون",
  description: "احسب توزيع الماكروز اليومي من البروتين والكربوهيدرات والدهون الصحية بدقة حسب هدفك ومؤشر كتلتك.",
  isFree: true,
  seoConfig: {
    metaTitle: "حاسبة البروتين والكارب والدهون مجاني فوري أونلاين | الماكروز",
    metaDescription: "احسب احتياج الجسم من البروتين والكارب والدهون مجاناً وفورياً أونلاين لبناء العضلات أو خسارة الدهون بدقة.",
    keywords: [
    "حاسبة احتياج الجسم من البروتين والكارب والدهون"
    ],
    h1Title: "حاسبة احتياج الجسم من البروتين والكارب والدهون مجاناً وفورياً أونلاين",
    faqs: arProteinCarbsFatCalculatorFaqs,
  },
  load: () => import("@/components/localized-tools/ar/Protein, Carbs-Fat Calculator"),
};
