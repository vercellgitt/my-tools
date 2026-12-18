
import LocaleHubPage from "@/components/home/LocaleHubPage";
import { spanishToolsRegistry } from "@/lib/tools/es";

export const metadata = {
  title: "Herramientas y calculadoras online gratis",
  description: "Descubre herramientas y calculadoras online gratuitas.",
};

export default function SpanishHubPage() {
  return (
    <LocaleHubPage
      locale="es"
      title="Herramientas y calculadoras online gratis"
      description="Descubre todas nuestras herramientas y calculadoras gratuitas."
      tools={spanishToolsRegistry}
    />
  );
}
