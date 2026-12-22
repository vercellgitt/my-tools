import type { ToolDefinition } from '../../types';
import { plKalkulatorBmiFaqs } from '@/components/localized-tools/pl/kalkulator-bmi/faq';

export const plKalkulatorBmiToolDef: ToolDefinition = {
  slug: 'kalkulator-bmi',
  translationKey: 'kalkulator-bmi',
  title: "Kalkulator BMI – Oblicz wskaźnik masy ciała online",
  description: "Kalkulator BMI online: oblicz wskaźnik BMI, sprawdź normy BMI, wzór BMI i zakres prawidłowej wagi automatycznie bez przycisków.",
  isFree: true,
  seoConfig: {
    metaTitle: "Kalkulator BMI – Oblicz BMI online i normy",
    metaDescription: "Kalkulator BMI online: oblicz wskaźnik BMI, sprawdź normy BMI, wzór BMI i zakres prawidłowej wagi automatycznie bez przycisków.",
    keywords: ["Kalkulator BMI", "oblicz BMI", "wskaźnik BMI", "licznik BMI", "obliczanie BMI", "wskaznik BMI", "test BMI", "BMI index kalkulator", "kalku BMI", "obliczania BMI", "obliczamy BMI", "kalkulator BMI online", "BMI skala", "BMI oblicz", "BMI kalkulator wiek", "BMI kalkulator dokładny", "BMI kalkulator wiek waga wzrost", "BMI jak obliczyć", "BMI wzór", "przelicznik BMI", "prawidłowe BMI", "BMI licznik", "normy BMI"],
    h1Title: "Kalkulator BMI – Oblicz wskaźnik masy ciała online",
    faqs: plKalkulatorBmiFaqs,
  },
  load: () => import('@/components/localized-tools/pl/kalkulator-bmi'),
};
