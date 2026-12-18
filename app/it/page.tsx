
import LocaleHubPage from "@/components/home/LocaleHubPage";
import { italianToolsRegistry } from "@/lib/tools/it";

export const metadata = {
  title: "Strumenti e calcolatori online gratuiti",
  description: "Scopri strumenti e calcolatori online gratuiti.",
};

export default function ItalianHubPage() {
  return (
    <LocaleHubPage
      locale="it"
      title="Strumenti e calcolatori online gratuiti"
      description="Scopri tutti i nostri strumenti e calcolatori gratuiti."
      tools={italianToolsRegistry}
    />
  );
}
