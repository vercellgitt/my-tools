
import LocaleHubPage from "@/components/home/LocaleHubPage";
import { arabicToolsRegistry } from "@/lib/tools/ar";

export const metadata = {
  title: "أدوات وحاسبات مجانية عبر الإنترنت",
  description: "اكتشف أدواتنا وحاسباتنا المجانية عبر الإنترنت.",
};

export default function ArabicHubPage() {
  return (
    <LocaleHubPage
      locale="ar"
      title="أدوات وحاسبات مجانية عبر الإنترنت"
      description="اكتشف جميع أدواتنا وحاسباتنا المجانية."
      tools={arabicToolsRegistry}
    />
  );
}
