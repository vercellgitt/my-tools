import Link from "next/link";
import { getTool } from "@/lib/tools";
import LanguageHub from "./LanguageHub";
import "./ToolGrid.css";

const popularTools = [
  {
    name: "Age Calculator",
    description: "Calculate your exact age in years, months, and days.",
    slug: "online-age-calculator-age-calculator-online",
    category: "Everyday",
  },
  {
    name: "Body Mass Index Calculator BMI",
    description: "Calculate your body mass index bmi.",
    slug: "body-mass-index-calculator-bmi",
    category: "Health",
  },
  {
    name: "Daily Water Intake Calculator",
    description: "Use our daily water intake calculator to find your optimal fluid requirement based on age etc.",
    slug: "daily-water-intake-calculator",
    category: "Health",
  },
  {
    name: "Percent Of Difference Formula",
    description: "How to calculate percentage of difference, and percent of difference formula.",
    slug: "how-to-calculate-percentage-of-difference",
    category: "Tools",
  },
  {
    name: "Pdf To Image",
    description: "Extract your Pdf To Image Converter.",
    slug: "pdf-to-image",
    category: "Utilities",
  },
  {
    name: "Image To Pdf",
    description: "Convert your images JPG PNG WebP to PDF.",
    slug: "image-to-pdf",
    category: "Utilities",
  },
  {
    name: "Date And Time Duration Calculator",
    description: "Calculate date and time duration in hours, minutes, days, weeks and years.",
    slug: "date-and-time-duration-calculator",
    category: "Time",
  },
  {
    name: "Word Counter",
    description: "Count words, characters, and sentences.",
    slug: "word-count-online-word-counter",
    category: "Text",
  },
  {
    name: "Maintenance Calorie Calculator",
    description: "Calculate your daily maintenance calorie requirements.",
    slug: "maintenance-calorie-calculator",
    category: "Health",
  },
  {
    name: "Word To PDF",
    description: "Fast Word to PDF online conversion.",
    slug: "word-to-pdf-transfer-from-conversion-word-to-pdf",
    category: "Tools",
  },
  {
    name: "Internet Speed Test",
    description: "Check your internet connection speed.",
    slug: "international-speed-test",
    category: "Tools",
  },
  {
    name: "Text To Speech MP3",
    description: "Convert written text into speech and download audio in MP3 format.",
    slug: "online-text-to-voice-text-to-audio-text-to-speech",
    category: "Text",
  },
  {
    name: "Pregnancy Due Date Calculator",
    description: "Calculate your estimated pregnancy due date.",
    slug: "pregnancy-due-date-calculator",
    category: "Health",
  },
  {
    name: "Conception Date Calculator",
    description: "Estimate your baby's conception date.",
    slug: "conception-date-calculator",
    category: "Health",
  },
  {
    name: "Date Difference Calculator",
    description: "Calculate the difference between two dates.",
    slug: "date-difference-calculator",
    category: "Time",
  },
  {
    name: "Days Until Calculator",
    description: "Calculate how many days are left until a specific date.",
    slug: "days-until-calculator",
    category: "Time",
  },
  {
    name: "Date Range Calculator",
    description: "Calculate the total number of days between two dates.",
    slug: "date-range-calculator",
    category: "Time",
  },
  {
    name: "Date Duration Calculator",
    description: "Calculate the duration between two calendar dates.",
    slug: "date-duration-calculator",
    category: "Time",
  },
  {
    name: "Hourly Pay Calculator",
    description: "Calculate your earnings based on hourly pay and working hours.",
    slug: "hourly-pay-calculator",
    category: "Work",
  },
  {
    name: "Hourly To Salary Calculator",
    description: "Convert hourly wages into annual, monthly and weekly salary.",
    slug: "hourly-to-salary-calculator",
    category: "Finance",
  },
  {
    name: "Salary To Hourly Calculator",
    description: "Convert your annual salary into an hourly wage.",
    slug: "salary-to-hourly-calculator",
    category: "Finance",
  },
  {
    name: "Overtime Pay Calculator",
    description: "Calculate overtime wages and total earnings.",
    slug: "overtime-pay-calculator",
    category: "Work",
  },
  {
    name: "Payroll Hours Calculator",
    description: "Calculate total working hours for payroll.",
    slug: "payroll-hours-calculator",
    category: "Work",
  },
  {
    name: "Weekly Wage Calculator",
    description: "Calculate your total weekly wages.",
    slug: "weekly-wage-calculator",
    category: "Finance",
  },
  {
    name: "Sale Discount Tax Calculator",
    description: "Calculate sale prices, discounts and tax percentages.",
    slug: "sale-discount-value-calculator-with-tax-percentage",
    category: "Finance",
  },
  {
    name: "PNG To JPG Converter",
    description: "Convert PNG images to JPG format.",
    slug: "format-png-to-jpg",
    category: "Utilities",
  },
  {
    name: "Photo Image Resizer",
    description: "Resize photos and images online.",
    slug: "photo-image-resizer",
    category: "Utilities",
  },
  {
    name: "Letter Case Converter",
    description: "Convert text between uppercase and lowercase.",
    slug: "letter-case-converter",
    category: "Text",
  },
];

export default function ToolGrid() {
  return (
    <>
      <section
        className="tool-section"
        id="popular-tools"
        aria-labelledby="popular-tools-heading"
      >
        <div className="container">
          <div className="tool-section-heading">
            <h2 id="popular-tools-heading">Popular Tools</h2>
            <p>Simple tools to help you get things done.</p>
          </div>

          <div className="tool-grid">
            {popularTools.map((item) => {
              const tool = getTool(item.slug);

              const content = (
                <>
                  <span className="tool-category">
                    {item.category}
                  </span>

                  <h3>{item.name}</h3>

                  <p>{item.description}</p>

                  <span className="tool-card-action">
                    {tool ? "Open tool →" : "Coming soon"}
                  </span>
                </>
              );

              return tool ? (
                <Link
                  href={`/${item.slug}`}
                  className="tool-card"
                  key={item.slug}
                >
                  {content}
                </Link>
              ) : (
                <div
                  className="tool-card tool-card-disabled"
                  key={item.slug}
                  aria-disabled="true"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Language Hub Section - Below Popular Tools */}
      <LanguageHub />
    </>
  );
}