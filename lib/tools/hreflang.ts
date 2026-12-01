
import type { ToolDefinition } from "./types";

import { toolsRegistry } from "./index";
import { germanToolsRegistry } from "./de";
import { frenchToolsRegistry } from "./fr";
import { spanishToolsRegistry } from "./es";
import { arabicToolsRegistry } from "./ar";
import { hindiToolsRegistry } from "./hi";
import { indonesianToolsRegistry } from "./id";
import { portugueseToolsRegistry } from "./pt";

const BASE_URL = "https://liebess.com";

const registries: Record<
  string,
  Record<string, ToolDefinition>
> = {
  en: toolsRegistry,
  de: germanToolsRegistry,
  fr: frenchToolsRegistry,
  es: spanishToolsRegistry,
  ar: arabicToolsRegistry,
  hi: hindiToolsRegistry,
  id: indonesianToolsRegistry,
  pt: portugueseToolsRegistry,
};

export function createHreflangLanguages(
  tool: ToolDefinition
): Record<string, string> {
  if (!tool.translationKey) return {};

  const languages: Record<string, string> = {};

  for (const [locale, registry] of Object.entries(registries)) {
    const match = Object.entries(registry).find(
      ([, candidate]) =>
        candidate.translationKey === tool.translationKey
    );

    if (!match) continue;

    const [slug] = match;

    const path =
      locale === "en"
        ? `/${encodeURIComponent(slug)}`
        : `/${locale}/${encodeURIComponent(slug)}`;

    languages[locale] = `${BASE_URL}${path}`;
  }

  if (languages.en) {
    languages["x-default"] = languages.en;
  }

  return languages;
}
