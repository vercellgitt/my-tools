
import LocaleHubPage from "@/components/home/LocaleHubPage";
import { dutchToolsRegistry } from "@/lib/tools/nl";

export const metadata = {
  title: "Gratis online tools en calculators",
  description: "Ontdek gratis online tools en calculators.",
};

export default function DutchHubPage() {
  return (
    <LocaleHubPage
      locale="nl"
      title="Gratis online tools en calculators"
      description="Ontdek al onze gratis online tools en calculators."
      tools={dutchToolsRegistry}
    />
  );
}
