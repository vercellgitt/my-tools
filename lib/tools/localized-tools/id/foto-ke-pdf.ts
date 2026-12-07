import { idFotoKePdfFaqs } from "@/components/localized-tools/id/foto-ke-pdf/faq";

export const idFotoKePdf = {
  slug: "foto-ke-pdf",
  translationKey: "image-to-pdf",
  title: "Foto ke PDF",
  description:
    "Alat gratis untuk cara mengubah foto ke PDF online dengan cepat. Gabungkan JPG, PNG, dan scan foto ke PDF tanpa watermark.",
  isFree: true,
  seoConfig: {
    metaTitle: "Foto ke PDF – Cara Mengubah Foto ke PDF Online Gratis",
    metaDescription:
      "Cara mengubah foto ke PDF online gratis dan cepat. Ubah foto ke PDF, scan foto ke PDF, dan gabungkan gambar ke PDF tanpa watermark serta menjaga kualitas.",
    keywords: [
      "foto ke pdf",
      "foto topdf",
      "scan foto ke pdf",
      "ubah foto ke pdf",
      "gambar to pdf",
      "foto pdf",
      "cara mengubah foto ke pdf",
      "gambar ke pdf",
      "foto jadi pdf",
      "merubah jpg ke pdf",
      "ubah gambar ke pdf",
      "ubah foto jadi pdf",
      "gambarke pdf",
    ],
    h1Title: "Foto ke PDF – Cara Mengubah Foto ke PDF Online Gratis & Cepat",
    faqs: idFotoKePdfFaqs,
  },
  load: () => import("@/components/localized-tools/id/foto-ke-pdf"),
};