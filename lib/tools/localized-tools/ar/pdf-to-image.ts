import { arPdfToImageFaqs } from "@/components/localized-tools/ar/pdf-to-image/faq";

export const arPdfToImage = {
  slug: "convert-pdf-to-images",
  translationKey: "pdf-to-image",
  title: "تحويل من بي دي اف الى الصور",
  description:
    "أداة مجانية وسريعة لـ تحويل من بي دي اف الى الصور وتحويل pdf الى الصورة بصيغ JPG و PNG و WEBP بجودة عالية وبدون برامج أو علامات مائية مباشرة عبر المتصفح.",
  isFree: true,
  seoConfig: {
    metaTitle: "تحويل من بي دي اف الى الصور مجانًا أونلاين – pdf الى الصورة",
    metaDescription:
      "قم بـ تحويل من بي دي اف الى الصور مجانًا وبسرعة فائقة أونلاين. أداة احترافية لـ تحويل pdf الى الصورة وتحويل البي دي اف الى الصور بصيغ JPG و PNG WEBP بدقة عالية.",
    keywords: [
      "تحويل من بي دي اف الى الصور",
      "تحويل pdf الى الصورة",
      "تحويل البي دي اف الى الصور",
      "تحويل ملف PDF إلى صور JPG",
      "تحويل PDF إلى صور PNG",
      "استخراج الصور من ملف PDF",
      "تحويل PDF إلى صور أونلاين مجانًا",
      "تحويل PDF إلى صور بدون برامج",
      "تحويل صفحات PDF إلى صور",
      "تحويل PDF إلى WEBP",
    ],
    h1Title: "تحويل من بي دي اف الى الصور أونلاين مجانًا وبجودة عالية",
    faqs: arPdfToImageFaqs,
  },
  load: () => import("@/components/localized-tools/ar/pdf-to-image"),
};