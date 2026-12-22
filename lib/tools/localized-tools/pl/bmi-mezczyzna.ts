import type { ToolDefinition } from '../../types';
import { plBmiMezczyznaFaqs } from '@/components/localized-tools/pl/bmi-mezczyzna/faq';

export const plBmiMezczyznaToolDef: ToolDefinition = {
  slug: 'bmi-mezczyzna',
  translationKey: 'bmi-mezczyzna',
  title: "BMI mężczyzna – Kalkulator BMI dla mężczyzn",
  description: "BMI mężczyzna: kalkulator BMI mężczyzn z oceną WHtR, docelową wagą i automatycznym przeliczaniem bez przycisków.",
  isFree: true,
  seoConfig: {
    metaTitle: "BMI mężczyzna – Kalkulator BMI mężczyzn online",
    metaDescription: "BMI mężczyzna: kalkulator BMI mężczyzn z oceną WHtR, docelową wagą i automatycznym przeliczaniem bez przycisków.",
    keywords: ["BMI mężczyzna", "kalkulator BMI mężczyzn", "kalkulator BMI mezczyzn", "oblicz BMI mężczyzny", "wskaźnik WHtR mężczyzn", "normy BMI mężczyzn"],
    h1Title: "BMI mężczyzna – Kalkulator BMI dla mężczyzn",
    faqs: plBmiMezczyznaFaqs,
  },
  load: () => import('@/components/localized-tools/pl/bmi-mezczyzna'),
};
