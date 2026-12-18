
import LocaleHubPage from "@/components/home/LocaleHubPage";
import { norwegianToolsRegistry } from "@/lib/tools/no";

export const metadata = {
  title: "Gratis nettverktøy og kalkulatorer",
  description: "Oppdag gratis nettverktøy og kalkulatorer.",
};

export default function NorwegianHubPage() {
  return (
    <LocaleHubPage
      locale="no"
      title="Gratis nettverktøy og kalkulatorer"
      description="Utforsk alle våre gratis verktøy og kalkulatorer."
      tools={norwegianToolsRegistry}
    />
  );
}
