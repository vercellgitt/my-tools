export const payrollHoursCalculator = {
  slug: "payroll-hours-calculator",
  translationKey: "payroll-hours-calculator",
  title: "Payroll Hours Calculator – Time Card & Work Hours Tracker",
  description:
    "Calculate payroll hours and minutes from clock-in and clock-out times automatically. Supports overnight shifts, break deductions, overtime, and CSV export.",
  keywords: [
    "time calculator for payroll",
    "pay time calculator",
    "figure payroll hours",
    "counting hours for payroll",
    "payroll calculator hours and minutes",
    "time calculator pay",
    "time card payroll calculator",
    "pay clock calculator",
    "time and wage calculator",
    "hour and wage calculator",
  ],
  load: () =>
    import("@/components/tools/all-calculator/payroll-hours-calculator"),
};
