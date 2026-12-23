export const hourlyWageToSalaryChart = {
  slug: "hourly-wage-to-salary-chart",
  translationKey: "hourly-wage-to-salary-chart",
  title: "Hourly Wage to Salary Chart – Custom Comparison Table & CSV",
  description:
    "Generate a custom hourly rate to salary chart comparing daily, weekly, biweekly, monthly, and annual income. Includes CSV export and print support.",
  keywords: [
    "hourly wage to salary chart",
    "hourly rate to salary chart",
    "hourly to salary chart",
    "hourly pay chart",
    "wage to annual salary table",
  ],
  load: () =>
    import("@/components/tools/all-calculator/hourly-wage-to-salary-chart"),
};
