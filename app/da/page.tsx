
import LocaleHubPage from "@/components/home/LocaleHubPage";
import { danishToolsRegistry } from "@/lib/tools/da";

export const metadata = {
  title: "Gratis onlineværktøjer og beregnere",
  description: "Udforsk gratis onlineværktøjer og beregnere.",
};

export default function DanishHubPage() {
  return (
    <LocaleHubPage
      locale="da"
      title="Gratis onlineværktøjer og beregnere"
      description="Udforsk alle vores gratis onlineværktøjer og beregnere."
      tools={danishToolsRegistry}
    />
  );
}
