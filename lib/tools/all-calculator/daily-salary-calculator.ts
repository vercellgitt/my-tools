export const dailySalaryCalculator = {
  slug: "daily-salary-calculator",
  translationKey: "daily-salary-calculator",
  title: "Daily Salary Calculator – Compute Pay & Wage Per Day",
  description:
    "Free daily salary calculator to compute salary per day, hourly wage, overtime, bonuses, and net pay from monthly, weekly, or annual income online.",
  keywords: [
    "daily salary calculator",
    "how to compute salary per day",
    "how to count salary per day",
    "daily pay calculator",
    "daily wage calculator",
    "per day salary calculator",
    "daily rate calculator",
    "how to calculate salary per day",
    "how to calculate monthly salary per day",
    "how to calculate daily salary",
  ],
  load: () =>
    import(
      "@/components/tools/all-calculator/daily-salary-calculator"
    ),
};
