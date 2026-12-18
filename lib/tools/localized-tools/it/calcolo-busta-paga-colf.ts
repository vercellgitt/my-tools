import { calcoloBustaPagaColfFaqs } from "@/components/localized-tools/it/calcolo-busta-paga-colf/faq";

export const itCalcoloBustaPagaColf = {
  slug: "calcolo-busta-paga-colf",
  translationKey: "domestic-worker-payslip-colf-badante-it",
  title: "Simulatore Busta Paga Colf e Badante",
  description: "Simula busta paga colf e badante con calcolo automatico di paga oraria, contributi INPS, tredicesima, ferie e TFR in tempo reale.",
  isFree: true,
  seoConfig: {
    metaTitle: "Simulatore Busta Paga Colf e Badante: INPS e TFR",
    metaDescription: "Calcola busta paga colf e badante online in automatico: compenso netto, contributi INPS, ferie maturate, tredicesima e TFR senza pulsanti.",
    keywords: ["simulazione busta paga badante gratis", "simulazione busta paga colf gratis", "simulazione busta paga colf", "calcolo busta paga colf", "calcolo delle ferie per colf a ore", "calcolo trattamento di fine rapporto colf"],
    h1Title: "Simulatore Busta Paga Colf e Badante: Calcolo Netto, INPS e TFR",
    faqs: calcoloBustaPagaColfFaqs,
  },
  load: () => import("@/components/localized-tools/it/calcolo-busta-paga-colf"),
};
