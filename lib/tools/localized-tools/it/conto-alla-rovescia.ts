import { itContoAllaRovesciaFaqs } from "@/components/localized-tools/it/conto-alla-rovescia/faq";

export const itContoAllaRovescia = {
  slug: "conto-alla-rovescia",
  translationKey: "tools.itContoAllaRovescia",
  title: "Conto alla Rovescia e Countdown Eventi",
  description: "Calcola in tempo reale il conto alla rovescia per countdown capodanno, conto rovescia natale o qualsiasi data futura personalizzata.",
  isFree: true,
  seoConfig: {
    metaTitle: "Conto alla Rovescia Online: Capodanno, Natale e Date",
    metaDescription: "Avvia un conto alla rovescia o conto rovescia online per countdown capodanno, conto rovescia natale e contatore alla rovescia online su misura.",
    keywords: ["conto alla rovescia", "conto rovescia", "countdown capodanno", "contatore alla rovescia online", "conto rovescia natale"],
    h1Title: "Conto alla Rovescia – Countdown Capodanno, Natale e Eventi",
    faqs: itContoAllaRovesciaFaqs,
  },
  load: () => import("@/components/localized-tools/it/conto-alla-rovescia"),
};
