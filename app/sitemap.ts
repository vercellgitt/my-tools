
import type { MetadataRoute } from "next";

import { toolsRegistry } from "@/lib/tools";
import { germanToolsRegistry } from "@/lib/tools/de";
import { frenchToolsRegistry } from "@/lib/tools/fr";
import { spanishToolsRegistry } from "@/lib/tools/es";
import { arabicToolsRegistry } from "@/lib/tools/ar";
import { indonesianToolsRegistry } from "@/lib/tools/id";
import { portugueseToolsRegistry } from "@/lib/tools/pt";
import { italianToolsRegistry } from "@/lib/tools/it";
import { polishToolsRegistry } from "@/lib/tools/pl";
import { dutchToolsRegistry } from "@/lib/tools/nl";
import { romanianToolsRegistry } from "@/lib/tools/ro";
import { norwegianToolsRegistry } from "@/lib/tools/no";
import { swedishToolsRegistry } from "@/lib/tools/sv";
import { danishToolsRegistry } from "@/lib/tools/da";

export const dynamic = "force-static";

const BASE_URL = "https://liebess.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about-us",
    "/contact-us",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const locales = [
    "en",
    "de",
    "fr",
    "it",
    "ar",
    "es",
    "id",
    "pt",
    "pl",
    "nl",
    "ro",
    "no",
    "sv",
    "da",
  ];

  // Static website pages
  const staticUrls = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
  }));

  // Language hub pages
  const languageHubUrls = locales.map((locale) => ({
    url: `${BASE_URL}/${locale}`,
  }));

  // Localized tool URLs
  const createLanguageUrls = (
    locale: string,
    registry: Record<string, unknown>
  ) =>
    Object.keys(registry).map((slug) => ({
      url: `${BASE_URL}/${locale}/${slug}`,
    }));

  // English tool URLs (without /en prefix)
  const englishToolUrls = Object.keys(toolsRegistry).map(
    (slug) => ({
      url: `${BASE_URL}/${slug}`,
    })
  );

  const allUrls: MetadataRoute.Sitemap = [
    ...staticUrls,
    ...languageHubUrls,
    ...englishToolUrls,

    ...createLanguageUrls("de", germanToolsRegistry),
    ...createLanguageUrls("fr", frenchToolsRegistry),
    ...createLanguageUrls("es", spanishToolsRegistry),
    ...createLanguageUrls("ar", arabicToolsRegistry),
    ...createLanguageUrls("id", indonesianToolsRegistry),
    ...createLanguageUrls("pt", portugueseToolsRegistry),
    ...createLanguageUrls("it", italianToolsRegistry),
    ...createLanguageUrls("pl", polishToolsRegistry),
    ...createLanguageUrls("nl", dutchToolsRegistry),
    ...createLanguageUrls("ro", romanianToolsRegistry),
    ...createLanguageUrls("no", norwegianToolsRegistry),
    ...createLanguageUrls("sv", swedishToolsRegistry),
    ...createLanguageUrls("da", danishToolsRegistry),
  ];

  // Remove duplicate URLs
  return Array.from(
    new Map(
      allUrls.map((entry) => [entry.url, entry])
    ).values()
  );
}
