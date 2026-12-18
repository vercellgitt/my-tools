
import type { Metadata } from "next";
import StaticPage from "@/components/layout/StaticPage";

export const metadata: Metadata = {
  title: "About Us | Liebess - Free Online Tools",
  description:
    "Discover Liebess, a collection of practical online calculators, PDF tools, converters, and digital resources designed to make everyday tasks easier.",
  alternates: {
    canonical: "/about-us",
  },
};

export default function AboutUsPage() {
  return (
    <StaticPage title="About Us">
      <p>
        Welcome to Liebess, an online platform that provides
        practical digital tools to help people complete everyday
        tasks more easily. Our goal is to make useful online
        resources simple to access and convenient to use.
      </p>

      <p>
        From everyday calculations and financial estimates to
        document conversion and text processing, Liebess brings
        together a growing collection of tools designed to address
        common digital needs. We aim to make these resources
        understandable and accessible to users with different
        levels of technical experience.
      </p>

      <h2>Our Mission</h2>

      <p>
        Our mission is to make everyday digital tasks simpler by
        providing useful, accessible, and easy-to-use online tools.
        We believe that common tasks should not require complicated
        software or unnecessary steps.
      </p>

      <p>
        We focus on practical functionality, clear interfaces, and
        a straightforward user experience. We also work to improve
        our tools based on their purpose and the needs of our
        visitors.
      </p>

      <h2>What We Offer</h2>

      <p>
        Liebess includes several categories of online tools.
        Our collection continues to develop as we work on adding
        and improving useful digital resources.
      </p>

      <h3>PDF and Document Tools</h3>

      <p>
        Our document tools help users perform common file-related
        tasks, such as converting images to PDF, extracting images
        from PDF files, and working with different document formats.
      </p>

      <h3>Online Calculators</h3>

      <p>
        We provide calculators for a variety of everyday needs.
        These include age calculations, date and time calculations,
        percentages, and other mathematical tasks.
      </p>

      <h3>Financial Calculators</h3>

      <p>
        Our financial calculators help users explore estimates
        related to taxes, discounts, percentages, and other
        financial calculations. Their results are intended for
        general informational and estimation purposes and should
        not be treated as professional financial advice.
      </p>

      <h3>Converters and Text Tools</h3>

      <p>
        Our collection also includes tools for converting file
        formats, processing text, counting words, and completing
        other common digital tasks.
      </p>

      <h3>Health and Everyday Information Tools</h3>

      <p>
        We offer general-purpose calculators and informational
        tools related to everyday needs, including body mass index,
        water intake, and other personal calculations. These tools
        are intended for general information and are not a
        substitute for professional medical advice.
      </p>

      <h3>Prayer Time and Other Useful Tools</h3>

      <p>
        Liebess also provides practical resources for everyday
        activities, including prayer time information and other
        useful digital tools.
      </p>

      <h2>Our Languages</h2>

      <p>
        We aim to make our resources accessible to people from
        different language backgrounds. Liebess is developed with
        multilingual support, including English, German, French,
        Spanish, Arabic, Indonesian, Portuguese, Italian, Polish,
        Dutch, Romanian, Norwegian, Swedish, and Danish.
      </p>

      <p>
        Language availability may vary depending on the tool
        and the content. We continue to work on improving the
        experience for visitors using different languages.
      </p>

      <h2>Our Commitment to Quality</h2>

      <p>
        We believe useful online tools should be clear,
        understandable, and convenient. We work to improve
        functionality, usability, accessibility, and compatibility
        across different devices and screen sizes.
      </p>

      <p>
        We also aim to explain the purpose and limitations of
        our tools so visitors can better understand their results
        and use them appropriately.
      </p>

      <h2>Free and Accessible Resources</h2>

      <p>
        Our goal is to make practical digital resources easy to
        find and use. We focus on creating a straightforward
        experience that helps visitors complete tasks without
        unnecessary complexity.
      </p>

      <h2>Get in Touch</h2>

      <p>
        We value feedback from our visitors. If you have a question,
        notice an issue, want to suggest an improvement, or have
        an idea for a useful tool, we welcome you to contact us.
      </p>

      <p>
        For questions or feedback about Liebess and its tools,
        please visit our Contact Us page.
      </p>
    </StaticPage>
  );
}
