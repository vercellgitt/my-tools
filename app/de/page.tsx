
import LocaleHubPage from "@/components/home/LocaleHubPage";
import { germanToolsRegistry } from "@/lib/tools/de";

export const metadata = {
  title: "Kostenlose Online-Tools und Rechner",
  description: "Entdecke kostenlose Online-Tools und Rechner auf Deutsch.",
};

export default function GermanHubPage() {
  return (
    <LocaleHubPage
      locale="de"
      title="Kostenlose Online-Tools und Rechner"
      description="Entdecke unsere kostenlosen Online-Tools und Rechner."
      tools={germanToolsRegistry}
    />
  );
}
