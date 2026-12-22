import type { ToolDefinition } from '../../types';
import { plPrawidlowaWagaKalkulatorFaqs } from '@/components/localized-tools/pl/prawidlowa-waga-do-wzrostu-i-wieku-kalkulator/faq';

export const plPrawidlowaWagaKalkulatorToolDef: ToolDefinition = {
  slug: 'prawidlowa-waga-do-wzrostu-i-wieku-kalkulator',
  translationKey: 'prawidlowa-waga-do-wzrostu-i-wieku-kalkulator',
  title: "Prawidłowa waga do wzrostu i wieku kalkulator",
  description: "Prawidłowa waga do wzrostu i wieku kalkulator: porównaj BMI, Devine i Robinsona oraz szacowany czas osiągnięcia celu.",
  isFree: true,
  seoConfig: {
    metaTitle: "Prawidłowa waga do wzrostu i wieku kalkulator",
    metaDescription: "Prawidłowa waga do wzrostu i wieku kalkulator: porównaj BMI, Devine i Robinsona oraz szacowany czas osiągnięcia celu.",
    keywords: ["prawidłowa waga do wzrostu i wieku kalkulator", "idealna waga kalkulator", "wzór Devine BMI", "wzór Robinsona BMI", "docelowa masa ciała"],
    h1Title: "Prawidłowa waga do wzrostu i wieku kalkulator",
    faqs: plPrawidlowaWagaKalkulatorFaqs,
  },
  load: () => import('@/components/localized-tools/pl/prawidlowa-waga-do-wzrostu-i-wieku-kalkulator'),
};
