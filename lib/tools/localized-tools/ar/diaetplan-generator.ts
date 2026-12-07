import { arHealthyDietPlanGeneratorFaqs } from "@/components/localized-tools/ar/diaetplan-generator/faq";

export const arHealthyDietPlanGenerator = {
  slug: "healthy-diet-plan-generator",
  title: "مولد جدول رجيم صحي لإنقاص الوزن",
  description: "أنشئ جدول رجيم صحي لإنقاص الوزن تلقائياً بناءً على بياناتك مع حساب مؤشر كتلة الجسم والوزن المثالي.",
  isFree: true,
  seoConfig: {
    metaTitle: "جدول رجيم صحي لإنقاص الوزن مجاني فوري أونلاين | نظام غذائي",
    metaDescription: "احصل على جدول رجيم صحي لإنقاص الوزن مجاناً وفورياً أونلاين مع حساب كتلة الجسم والوزن المثالي وتعديل الوزن.",
    keywords: [
    "جدول رجيم صحي لانقاص الوزن"
    ],
    h1Title: "جدول رجيم صحي لإنقاص الوزن مجاناً وفورياً أونلاين",
    faqs: arHealthyDietPlanGeneratorFaqs,
  },
  load: () => import("@/components/localized-tools/ar/diaetplan-generator"),
};
