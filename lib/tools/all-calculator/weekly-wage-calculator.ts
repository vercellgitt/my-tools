export const weeklyWageCalculator = {
  slug: "weekly-wage-calculator",
  translationKey: "weekly-wage-calculator",
  title: "Weekly Wage Calculator – Biweekly, Monthly & Annual Pay",
  description:
    "Use our free weekly wage calculator to calculate weekly, biweekly, semimonthly, monthly, and annual gross and net pay with overtime automatically.",
  keywords: [
    "weekly wage calculator",
    "biweekly pay calculator",
    "year pay calculator",
    "salary calculator per year",
    "yearly to hourly wage converter",
    "annual pay calculator hourly",
  ],
  load: () =>
    import("@/components/tools/all-calculator/weekly-wage-calculator"),
};
