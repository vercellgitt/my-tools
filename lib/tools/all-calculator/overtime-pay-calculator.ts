export const overtimePayCalculator = {
  slug: "overtime-pay-calculator",
  translationKey: "overtime-pay-calculator",
  title: "Overtime Pay Calculator – Time and a Half & Double Time",
  description:
    "Calculate regular pay, overtime hourly rate, double-time earnings, gross pay, and estimated net pay after tax automatically with our overtime pay calculator.",
  keywords: [
    "overtime calculator",
    "overtime pay calculator",
    "payroll calculator with overtime",
    "paycheck calculator with overtime",
    "pay overtime calculator",
    "formula for calculating overtime pay",
    "figuring overtime pay",
    "work out overtime pay",
    "tax calculator with overtime",
  ],
  load: () =>
    import("@/components/tools/all-calculator/overtime-pay-calculator"),
};
