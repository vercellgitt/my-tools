import { frPhotoEnPdfFaqs } from "@/components/localized-tools/fr/photo-en-pdf/faq";

export const frPhotoEnPdf = {
  slug: "photo-en-pdf-convertir-image-jpg-png-tiff-bmp",
  translationKey: "image-to-pdf",
  title: "Photo en PDF – Convertir Image JPG, PNG, TIFF, BMP en PDF",
  description:
    "Utilisez photo en pdf pour convertir image en pdf, convertir un jpg en pdf, png, tiff ou bmp facilement en ligne et gratuitement avec tri et rotation.",
  isFree: true,
  seoConfig: {
    metaTitle: "Photo en PDF : Convertir Image JPG, PNG, TIFF, BMP Gratuit",
    metaDescription:
      "Outil photo en pdf pour convertir image en pdf, jpg, jpeg, png, tiff et bmp en document PDF propre et gratuit. Triez, pivotez et téléchargez en un clic.",
    keywords: [
      "photo-en-pdf-convertir-image-jpg-png-tiff-bmp",
      "photo en pdf",
      "convertir image en pdf",
      "convertir un jpg en pdf",
      "convertir img en pdf",
      "conversion png pdf",
    ],
    h1Title:
      "Photo en PDF : convertir image en PDF, JPG, JPEG, PNG, TIFF et BMP facilement",
    faqs: frPhotoEnPdfFaqs,
  },
  load: () => import("@/components/localized-tools/fr/photo-en-pdf"),
};