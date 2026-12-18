
import LocaleHubPage from "@/components/home/LocaleHubPage";
import { indonesianToolsRegistry } from "@/lib/tools/id";

export const metadata = {
  title: "Alat dan Kalkulator Online Gratis",
  description: "Temukan berbagai alat dan kalkulator online gratis.",
};

export default function IndonesianHubPage() {
  return (
    <LocaleHubPage
      locale="id"
      title="Alat dan Kalkulator Online Gratis"
      description="Temukan semua alat dan kalkulator online gratis kami."
      tools={indonesianToolsRegistry}
    />
  );
}
