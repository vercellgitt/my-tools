
import LocaleHubPage from "@/components/home/LocaleHubPage";
import { frenchToolsRegistry } from "@/lib/tools/fr";

export const metadata = {
  title: "Outils et calculateurs en ligne gratuits",
  description: "Découvrez nos outils et calculateurs gratuits en français.",
};

export default function FrenchHubPage() {
  return (
    <LocaleHubPage
      locale="fr"
      title="Outils et calculateurs en ligne gratuits"
      description="Découvrez tous nos outils et calculateurs gratuits."
      tools={frenchToolsRegistry}
    />
  );
}
