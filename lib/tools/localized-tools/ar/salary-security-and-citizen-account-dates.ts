import { paymentDatesCalendarFaqs } from "@/components/localized-tools/ar/salary-security-and-citizen-account-dates/faq";

export const arSalarySecurityAndCitizenAccountDates = {
  slug: "salary-security-and-citizen-account-dates",
  translationKey: "salary-security-and-citizen-account-dates",
  title: "مواعيد الرواتب والضمان وحساب المواطن وحافز",
  description:
    "استعرض مواعيد الرواتب والضمان وحساب المواطن وحافز والأيام المتبقية وحالة الصرف والجدول الشهري والتقويم السنوي تلقائيًا.",
  isFree: true,
  seoConfig: {
    metaTitle: "مواعيد الرواتب والضمان وحساب المواطن وحافز — جدول الصرف",
    metaDescription:
      "تابع مواعيد الرواتب والضمان وحساب المواطن وحافز والأيام المتبقية والجدول الشهري والتقويم السنوي لمواعيد الصرف تلقائيًا.",
    keywords: [
      "مواعيد الرواتب والضمان وحساب المواطن",
      "مواعيد الرواتب وحافز وحساب المواطن",
    ],
    h1Title:
      "مواعيد الرواتب والضمان وحساب المواطن وحافز — التقويم الشهري والسنوي لمواعيد الصرف",
    faqs: paymentDatesCalendarFaqs,
  },
  load: () =>
    import("@/components/localized-tools/ar/salary-security-and-citizen-account-dates"),
};
