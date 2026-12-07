import { deBmiRechnerKinderFaqs } from "@/components/localized-tools/de/bmi-rechner-kinder/faq";

export const deBmiRechnerKinder = {
  slug: "bmi-rechner-kinder",
  translationKey: "bmi-rechner-kinder",
  title: 'BMI Rechner für Kinder – Kostenlos & Online',
  description: 'BMI Rechner für Kinder kostenlos: BMI von Kindern berechnen, BMI Tabelle bei Kindern verstehen und altersgerechte Werte schnell online prüfen.',
  isFree: true,
  seoConfig: {
    metaTitle: 'BMI Rechner für Kinder – Kostenlos & Online | BMI Kinder',
    metaDescription: 'BMI Rechner für Kinder kostenlos: BMI von Kindern berechnen, BMI Tabelle bei Kindern verstehen und altersgerechte Werte schnell online prüfen.',
    keywords: [
      'bmi rechner kindern',
      'bmi rechner jugendlich',
      'bmi rechner teenager',
      'bmi jugendlich',
      'bmi jugendlich rechner',
      'bmi rechner für jugendliche',
      'bmi bei jugendlich',
      'bmi bei kindern tabelle',
      'bmi für jugendliche',
      'bmi rechner bei jugendlichen',
      'bmi rechner für teenager',
      'bmi teenager rechner',
      'teenager bmi rechner',
      'bmi von kindern berechnen',
      'bmi tabelle bei kindern'
    ],
    h1Title: 'BMI Rechner für Kinder: Perzentilen und Richtwerte online berechnen',
    faqs: deBmiRechnerKinderFaqs,
  },
  load: () => import("@/components/localized-tools/de/bmi-rechner-kinder"),
};
