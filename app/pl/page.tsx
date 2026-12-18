
import LocaleHubPage from "@/components/home/LocaleHubPage";
import { polishToolsRegistry } from "@/lib/tools/pl";

export const metadata = {
  title: "Darmowe narzędzia i kalkulatory online",
  description: "Odkryj darmowe narzędzia i kalkulatory online.",
};

export default function PolishHubPage() {
  return (
    <LocaleHubPage
      locale="pl"
      title="Darmowe narzędzia i kalkulatory online"
      description="Odkryj wszystkie nasze bezpłatne narzędzia i kalkulatory."
      tools={polishToolsRegistry}
    />
  );
}
