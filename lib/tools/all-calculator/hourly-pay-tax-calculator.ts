export const hourlyPayTaxCalculator = {
  slug: "hourly-pay-tax-calculator",
  translationKey: "hourly-pay-tax-calculator",
  title: "Hourly Pay Tax Calculator – Net Take-Home Pay Estimator",
  description:
    "Estimate your net take-home pay, total taxes, pension, insurance deductions, and effective hourly wage after tax automatically with our hourly tax calculator.",
  keywords: [
    "hourly pay tax calculator",
    "hourly wage tax calculator",
    "hourly salary tax calculator",
    "hourly wage and tax calculator",
    "pay rate after tax",
    "pay rate tax calculator",
    "payroll tax calculator hourly",
    "hourly salary paycheck calculator",
    "hourly wage paycheck calculator",
    "hourly rate paycheck calculator",
    "hourly pay stub calculator",
    "net pay salary calculator",
  ],
  load: () =>
    import("@/components/tools/all-calculator/hourly-pay-tax-calculator"),
};
