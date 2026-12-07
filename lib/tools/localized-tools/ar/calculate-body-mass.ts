import { arCalculateBodyMassFaqs } from "@/components/localized-tools/ar/Calculate-body-mass/faq";

export const arCalculateBodyMass = {
  slug: "calculate-body-mass",
  title: "حساب كتلة الجسم ومؤشر BMI",
  description: "احسب كتلة الجسم ومؤشر كتلة الجسم بدقة فورية مع معرفة الفئة الوزنية، النطاق الصحي، وتعديل الوزن المطلوب باللغة العربية.",
  isFree: true,
  seoConfig: {
    metaTitle: "حساب كتلة الجسم مجاني فوري أونلاين | حاسبة مؤشر BMI",
    metaDescription: "احسب كتلة الجسم ومؤشر كتلة الجسم مجاناً وفورياً أونلاين مع معرفة الوزن المثالي وتصنيف BMI للرجال والنساء بسهولة ووضوح.",
    keywords: [
    "حساب كتلة الجسم",
    "كتلة الجسم",
    "مؤشر كتلة الجسم",
    "حساب bmi",
    "قياس كتلة الجسم",
    "حساب مؤشر كتلة الجسم",
    "حساب كتلة الجسم للنساء",
    "bmi حساب",
    "طريقة حساب كتلة الجسم",
    "حساب كتلة الجسم والوزن المثالي",
    "حاسبة كتلة الجسم",
    "حساب كتلة الجسم للرجال",
    "حساب كتلة الجسم bmi",
    "bmi calculator حساب",
    "حاسبة مؤشر كتلة الجسم",
    "حاسبة bmi",
    "كيفية حساب كتلة الجسم"
    ],
    h1Title: "حساب كتلة الجسم ومؤشر BMI مجاناً وفورياً أونلاين",
    faqs: arCalculateBodyMassFaqs,
  },
  load: () => import("@/components/localized-tools/ar/Calculate-body-mass"),
};
