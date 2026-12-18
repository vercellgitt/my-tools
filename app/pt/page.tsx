
import LocaleHubPage from "@/components/home/LocaleHubPage";
import { portugueseToolsRegistry } from "@/lib/tools/pt";

export const metadata = {
  title: "Ferramentas e calculadoras online gratuitas",
  description: "Descubra ferramentas e calculadoras online gratuitas.",
};

export default function PortugueseHubPage() {
  return (
    <LocaleHubPage
      locale="pt"
      title="Ferramentas e calculadoras online gratuitas"
      description="Explore todas as nossas ferramentas e calculadoras gratuitas."
      tools={portugueseToolsRegistry}
    />
  );
}
