export const dailyOvertimeCalculator = {
  slug: "daily-overtime-calculator",
  translationKey: "daily-overtime-calculator",
  title: "Daily Overtime Calculator – Double Time & Pay Tool",
  description:
    "Calculate regular hours, overtime pay, and double-time earnings accurately with our free daily overtime calculator. Includes unpaid break deductions.",
  keywords: [
    "daily overtime calculator",
  ],
  load: () =>
    import(
      "@/components/tools/all-calculator/daily-overtime-calculator"
    ),
};
