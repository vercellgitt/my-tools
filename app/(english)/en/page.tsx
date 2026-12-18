
import type { Metadata } from "next";
import LocaleHubPage from "@/components/home/LocaleHubPage";
import { toolsRegistry } from "@/lib/tools";

export const metadata: Metadata = {
  title: "English Online Tools and Calculators | Liebess",
  description:
    "Explore free English online calculators, converters, PDF tools and useful online tools.",
  alternates: {
    canonical: "/en",
  },
};

export default function EnglishHubPage() {
  return (
    <LocaleHubPage
      locale=""
      title="Free English Online Tools"
      description="Explore our collection of free online tools and calculators."
      tools={toolsRegistry}
    />
  );
}
