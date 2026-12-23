import { ptCalcularHoraAulaProfessorFaqs } from "@/components/localized-tools/pt/calcular-hora-aula-professor/faq";

export const ptCalcularHoraAulaProfessor = {
  slug: "calcular-hora-aula-professor",
  translationKey: "calcular-hora-aula-professor",
  title: "Calcular Hora Aula Professor",
  description: "Use a ferramenta para calcular hora aula professor com base de 4,5 semanas, adicional hora-atividade de 5% e DSR de 1/6 conforme normas da CLT.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcular Hora Aula Professor – 4,5 Semanas, 5% e DSR 1/6",
    metaDescription: "Use a ferramenta para calcular hora aula professor com base de 4,5 semanas, adicional hora-atividade de 5% e DSR de 1/6 conforme normas da CLT.",
    keywords: [
      "calcular hora aula professor"
    ],
    h1Title: "Calcular Hora Aula Professor – Hora-Atividade e DSR 1/6",
    faqs: ptCalcularHoraAulaProfessorFaqs,
  },
  load: () => import("@/components/localized-tools/pt/calcular-hora-aula-professor"),
};
