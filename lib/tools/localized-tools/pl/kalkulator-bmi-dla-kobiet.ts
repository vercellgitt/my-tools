import type { ToolDefinition } from '../../types';
import { plKalkulatorBmiDlaKobietFaqs } from '@/components/localized-tools/pl/kalkulator-bmi-dla-kobiet/faq';

export const plKalkulatorBmiDlaKobietToolDef: ToolDefinition = {
  slug: 'kalkulator-bmi-dla-kobiet',
  translationKey: 'kalkulator-bmi-dla-kobiet',
  title: "Kalkulator BMI dla kobiet – Normy i proporcje ciała",
  description: "Kalkulator BMI dla kobiet: oblicz BMI kobiety, sprawdź WHtR, docelową wagę i normy automatycznie bez przycisków.",
  isFree: true,
  seoConfig: {
    metaTitle: "Kalkulator BMI dla kobiet – Oblicz BMI kobiety",
    metaDescription: "Kalkulator BMI dla kobiet: oblicz BMI kobiety, sprawdź WHtR, docelową wagę i normy automatycznie bez przycisków.",
    keywords: ["kalkulator BMI dla kobiet", "kalkulator BMI dla kobiety", "kalkulator BMI kobiet", "oblicz BMI kobieta", "wskaźnik talia-wzrost WHtR", "prawidłowa masa ciała kobiet"],
    h1Title: "Kalkulator BMI dla kobiet – Normy i proporcje ciała",
    faqs: plKalkulatorBmiDlaKobietFaqs,
  },
  load: () => import('@/components/localized-tools/pl/kalkulator-bmi-dla-kobiet'),
};
