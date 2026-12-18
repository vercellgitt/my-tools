
import LocaleHubPage from "@/components/home/LocaleHubPage";
import { swedishToolsRegistry } from "@/lib/tools/sv";

export const metadata = {
  title: "Gratis onlineverktyg och kalkylatorer",
  description: "Upptäck gratis onlineverktyg och kalkylatorer.",
};

export default function SwedishHubPage() {
  return (
    <LocaleHubPage
      locale="sv"
      title="Gratis onlineverktyg och kalkylatorer"
      description="Utforska alla våra kostnadsfria verktyg och kalkylatorer."
      tools={swedishToolsRegistry}
    />
  );
}
