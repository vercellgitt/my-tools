import { deBmiTabelleFaqs } from "@/components/localized-tools/de/bmi-tabelle/faq";

export const deBmiTabelle = {
  slug: "bmi-tabelle",
  translationKey: "bmi-tabelle",
  title: 'BMI Tabelle – Kostenlos, Schnell & Online',
  description: 'BMI Tabelle kostenlos nutzen: BMI tabellen, tabelle für bmi, BMI Tabelle Mann und Frau übersichtlich vergleichen und eigenen Wert berechnen.',
  isFree: true,
  seoConfig: {
    metaTitle: 'BMI Tabelle – Kostenlos, Schnell & Online | Body Mass Index',
    metaDescription: 'BMI Tabelle kostenlos nutzen: BMI tabellen, tabelle für bmi, BMI Tabelle Mann und Frau übersichtlich vergleichen und eigenen Wert berechnen.',
    keywords: [
      'bmi tabelle',
      'bmi tabellen',
      'bmitabelle',
      'tabelle bmi',
      'tabelle für bmi',
      'bmi tabelle mann',
      'bmi tabelle frauen nach alter',
      'bmi tabelle frauen',
      'bmi frauen tabelle',
      'bmi tabelle männer nach alter',
      'bmi bei frauen tabelle',
      'bmi bei kindern tabelle',
      'bmi tabelle für frauen',
      'body mass index tabelle',
      'tabelle bmi frauen',
      'tabelle für body mass index'
    ],
    h1Title: 'BMI Tabelle: Richtwerte, Bereiche & Übersicht online prüfen',
    faqs: deBmiTabelleFaqs,
  },
  load: () => import("@/components/localized-tools/de/bmi-tabelle"),
};
