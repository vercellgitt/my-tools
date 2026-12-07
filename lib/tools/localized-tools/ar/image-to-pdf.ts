import { arImageToPdfFaqs } from "@/components/localized-tools/ar/image-to-pdf/faq";

export const arImageToPdf = {
  slug: "tahwil-al-suwar-ila-pdf",
  translationKey: "image-to-pdf",
  title: "تحويل الصوره الى بي دي اف",
  description:
    "أداة مجانية وسريعة لـ تحويل الصوره الى بي دي اف وتحويل الصور الى بي دي اف و تحويل صورة الى pdf مع ترتيب وتدوير الصفحات بسهولة ووضوح.",
  isFree: true,
  seoConfig: {
    metaTitle: "تحويل الصوره الى بي دي اف وتحويل الصور الى PDF مجانًا",
    metaDescription:
      "أداة سهلة لـ تحويل الصوره الى بي دي اف وتحويل الصور الى بي دي اف وتحويل صورة الى pdf و تحويل صوره الي pdf مع ترتيب وتدوير الصور بدقة وسرعة.",
    keywords: [
      "تحويل صورة الى pdf",
      "تحويل الصور الى بي دي اف",
      "تحويل الصورة الى بي دي اف",
      "تحويل الصوره الى بي دي اف",
      "تحويل الصوره الىpdf",
      "تحويل الصورة الى pdf",
      "تحويل صوره الي pdf",
      "تحويل من صوره الى pdf",
      "تحويل الصورة ل pdf",
      "تحويل صورة الى ملف pdf",
      "تحويل من صوره الى بي دي اف",
      "تحويل الصوره ل pdf",
      "تحويل الصورة الى ملف pdf",
    ],
    h1Title:
      "تحويل الصوره الى بي دي اف وتحويل الصور الى بي دي اف بسهولة وسرعة",
    faqs: arImageToPdfFaqs,
  },
  load: () => import("@/components/localized-tools/ar/image-to-pdf"),
};