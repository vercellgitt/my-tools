import { calcoloBustaPagaFaqs } from "@/components/localized-tools/it/calcolo-busta-paga/faq";

export const itCalcoloBustaPaga = {
  slug: "calcolo-busta-paga",
  translationKey: "payslip-simulator-it",
  title: "Simulatore Busta Paga Online",
  description: "Simula la busta paga mensile online in Italia con calcolo automatico di IRPEF, contributi INPS, detrazioni, ferie e conguaglio senza pulsanti.",
  isFree: true,
  seoConfig: {
    metaTitle: "Simulatore Busta Paga Online: Calcolo Netto e IRPEF",
    metaDescription: "Simula la busta paga mensile con IRPEF, INPS, detrazioni, bonus e ferie in tempo reale. Calcolo automatico gratuito senza pulsanti.",
    keywords: ["calcolo busta paga", "simulazione busta paga gratis", "simulazione busta paga mensile", "simulazione busta paga online", "simulazione busta paga", "trattenute busta paga", "calcolo busta paga online", "busta paga calcolo", "calcolo della busta paga", "calcolo trattenute busta paga", "irpef busta paga", "busta paga calcolo irpef"],
    h1Title: "Simulatore Busta Paga Online: Calcolo Netto, IRPEF e Trattenute",
    faqs: calcoloBustaPagaFaqs,
  },
  load: () => import("@/components/localized-tools/it/calcolo-busta-paga"),
};
