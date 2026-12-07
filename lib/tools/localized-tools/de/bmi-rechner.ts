import { deBmiRechnerFaqs } from "@/components/localized-tools/de/bmi-rechner/faq";

export const deBmiRechner = {
  slug: "bmi-rechner",
  translationKey: "bmi-rechner",
  title: 'BMI Rechner – Kostenlos, Schnell & Online',
  description: 'BMI Rechner kostenlos nutzen: Body-Mass-Index schnell und online berechnen, BMI Wert prüfen und gesunde Richtwerte verständlich nachlesen.',
  isFree: true,
  seoConfig: {
    metaTitle: 'BMI Rechner – Kostenlos, Schnell & Online | Body Mass Index',
    metaDescription: 'BMI Rechner kostenlos nutzen: Body-Mass-Index schnell und online berechnen, BMI Wert prüfen und gesunde Richtwerte verständlich nachlesen.',
    keywords: [
      'bmi rechner',
      'rechner bmi',
      'bmi re chner',
      'rechner für bmi',
      'body mass index rechner',
      'bmi rechner kostenlos',
      'bmi wert',
      'bmi wert berechnen',
      'bmi messen',
      'bmi messer',
      'kostenloser bmi rechner',
      'bmiwert',
      'werte bmi'
    ],
    h1Title: 'BMI Rechner: Body-Mass-Index kostenlos und online berechnen',
    faqs: deBmiRechnerFaqs,
  },
  load: () => import("@/components/localized-tools/de/bmi-rechner"),
};
