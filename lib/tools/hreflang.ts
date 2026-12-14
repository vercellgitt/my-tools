
import type { ToolDefinition } from "./types";

import { toolsRegistry } from "./index";
import { germanToolsRegistry } from "./de";
import { frenchToolsRegistry } from "./fr";
import { spanishToolsRegistry } from "./es";
import { arabicToolsRegistry } from "./ar";
import { indonesianToolsRegistry } from "./id";
import { portugueseToolsRegistry } from "./pt";
import { italianToolsRegistry } from "./it";
import { polishToolsRegistry } from "./pl";
import { dutchToolsRegistry } from "./nl";
import { romanianToolsRegistry } from "./ro";
import { norwegianToolsRegistry } from "./no";
import { swedishToolsRegistry } from "./sv";
import { danishToolsRegistry } from "./da";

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
  id: indonesianToolsRegistry,
  pt: portugueseToolsRegistry,
  it: italianToolsRegistry,
  pl: polishToolsRegistry,
  nl: dutchToolsRegistry,
  ro: romanianToolsRegistry,
  no: norwegianToolsRegistry,
  sv: swedishToolsRegistry,
  da: danishToolsRegistry,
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
