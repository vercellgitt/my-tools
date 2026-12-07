import { deBmiRechnerJugendlicheFaqs } from "@/components/localized-tools/de/bmi-rechner-jugendliche/faq";

export const deBmiRechnerJugendliche = {
  slug: "bmi-rechner-jugendliche",
  translationKey: "bmi-rechner-jugendliche",
  title: 'BMI Rechner für Jugendliche – Kostenlos & Schnell',
  description: 'BMI Rechner für Jugendliche kostenlos: BMI rechner für jugendliche, BMI teenager rechner und Alterswerte schnell und übersichtlich berechnen.',
  isFree: true,
  seoConfig: {
    metaTitle: 'BMI Rechner für Jugendliche – Kostenlos & Schnell | Teenager',
    metaDescription: 'BMI Rechner für Jugendliche kostenlos: BMI rechner für jugendliche, BMI teenager rechner und Alterswerte schnell und übersichtlich berechnen.',
    keywords: [
      'bmi rechner jugendlich',
      'bmi rechner teenager',
      'bmi jugendlich',
      'bmi jugendlich rechner',
      'bmi rechner für jugendliche',
      'bmi bei jugendlich',
      'bmi rechner bei jugendlichen',
      'bmi rechner für teenager',
      'bmi teenager rechner',
      'teenager bmi rechner',
      'bmi rechner mit alter',
      'bmi alter',
      'bmi rechner alter',
      'bmi rechner mit alter und geschlecht'
    ],
    h1Title: 'BMI Rechner für Jugendliche & Teenager: Werte online berechnen',
    faqs: deBmiRechnerJugendlicheFaqs,
  },
  load: () => import("@/components/localized-tools/de/bmi-rechner-jugendliche"),
};
