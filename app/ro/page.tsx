
import LocaleHubPage from "@/components/home/LocaleHubPage";
import { romanianToolsRegistry } from "@/lib/tools/ro";

export const metadata = {
  title: "Instrumente și calculatoare online gratuite",
  description: "Descoperă instrumente și calculatoare online gratuite.",
};

export default function RomanianHubPage() {
  return (
    <LocaleHubPage
      locale="ro"
      title="Instrumente și calculatoare online gratuite"
      description="Descoperă toate instrumentele și calculatoarele noastre gratuite."
      tools={romanianToolsRegistry}
    />
  );
}
