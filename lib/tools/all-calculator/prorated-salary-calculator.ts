export const proratedSalaryCalculator = {
  slug: "prorated-salary-calculator",
  translationKey: "prorated-salary-calculator",
  title: "Prorated Salary Calculator – Pro Rata & Partial Month Pay",
  description:
    "Calculate prorated salary for mid-month joining, resignation, part-time schedules, and unpaid leave deductions automatically with daily and weekly breakdowns.",
  keywords: [
    "prorated salary calculator",
    "calculate prorated salary",
    "pay calculator pro rata",
    "holiday pay zero hours contract",
  ],
  load: () =>
    import("@/components/tools/all-calculator/prorated-salary-calculator"),
};
