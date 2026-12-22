import type { ToolDefinition } from '../../types';
import { plKalkulatorBmiDlaDzieciFaqs } from '@/components/localized-tools/pl/kalkulator-bmi-dla-dzieci/faq';

export const plKalkulatorBmiDlaDzieciToolDef: ToolDefinition = {
  slug: 'kalkulator-bmi-dla-dzieci',
  translationKey: 'kalkulator-bmi-dla-dzieci',
  title: "Kalkulator BMI dla dzieci i młodzieży – Siatki centylowe",
  description: "Kalkulator BMI dla dzieci: sprawdź BMI dzieci, wskaźnik centylowy i strefę wzrostu automatycznie. Darmowe narzędzie online.",
  isFree: true,
  seoConfig: {
    metaTitle: "Kalkulator BMI dla dzieci i młodzieży online",
    metaDescription: "Kalkulator BMI dla dzieci: sprawdź BMI dzieci, wskaźnik centylowy i strefę wzrostu automatycznie. Darmowe narzędzie online.",
    keywords: ["kalkulator BMI dla dzieci", "kalkulator BMI dzieci", "BMI dzieci kalkulator", "kalkulator BMI dzieci i młodzieży", "siatka centylowa BMI", "wzrost i waga dziecka"],
    h1Title: "Kalkulator BMI dla dzieci i młodzieży – Siatki centylowe",
    faqs: plKalkulatorBmiDlaDzieciFaqs,
  },
  load: () => import('@/components/localized-tools/pl/kalkulator-bmi-dla-dzieci'),
};
