
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { ToolDefinition } from "./types";
import { createHreflangLanguages } from "./hreflang";

const BASE_URL = "https://liebess.com";

type ToolComponentProps = {
  slug?: string;
};

function createLocalizedUrl(locale: string, slug: string) {
  const encodedSlug = encodeURIComponent(slug);

  return locale === "en"
    ? `${BASE_URL}/${encodedSlug}`
    : `${BASE_URL}/${locale}/${encodedSlug}`;
}

function getOpenGraphLocale(locale: string) {
  const locales: Record<string, string> = {
    de: "de_DE",
    fr: "fr_FR",
    es: "es_ES",
    ar: "ar_SA",
    id: "id_ID",
    pt: "pt_BR",
    it: "it_IT",
    pl: "pl_PL",
    nl: "nl_NL",
    ro: "ro_RO",
    no: "nb_NO",
    sv: "sv_SE",
    da: "da_DK",
  };

  return locales[locale] || "en_US";
}

export function createToolMetadata(
  tool: ToolDefinition,
  slug: string,
  locale: string
): Metadata {
  const seo = tool.seoConfig;
  const title = seo?.metaTitle || tool.title;
  const description = seo?.metaDescription || tool.description;

  const url = createLocalizedUrl(locale, slug);
  const languages = createHreflangLanguages(tool);

  return {
    metadataBase: new URL(BASE_URL),
    title: { absolute: title },
    description,
    keywords: seo?.keywords || tool.keywords,
    authors: [{ name: "Liebess" }],
    publisher: "Liebess",

   alternates: {
  canonical: url,
  ...(Object.keys(languages).length > 0
    ? { languages }
    : seo?.hreflang
      ? { languages: seo.hreflang }
      : {}),
},

    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },

    openGraph: {
      type: "website",
      url,
      siteName: "Liebess",
      title,
      description,
      locale: getOpenGraphLocale(locale),
    },

    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default function ToolRenderer({
  tool,
  slug,
  locale,
}: {
  tool: ToolDefinition;
  slug: string;
  locale: string;
}) {
  const ToolComponent = dynamic<ToolComponentProps>(
    async () => {
      const module = await tool.load();
      return module.default as ComponentType<ToolComponentProps>;
    },
    {
      loading: () => (
        <div style={{ textAlign: "center", padding: 40 }}>
          Loading...
        </div>
      ),
    }
  );

  const seo = tool.seoConfig;
  const title = seo?.metaTitle || tool.title;
  const description = seo?.metaDescription || tool.description;
  const keywords = seo?.keywords || tool.keywords || [];

  const url = createLocalizedUrl(locale, slug);

  const faqs = seo?.faqs || [];
  const article = seo?.article;

  const graph: Record<string, any>[] = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      isPartOf: {
        "@id": `${BASE_URL}/#website`,
      },
      mainEntity: {
        "@id": `${url}#webapp`,
      },
    },
    {
      "@type": "WebApplication",
      "@id": `${url}#webapp`,
      name: title,
      description,
      url,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript enabled",

      ...(tool.isFree === true && {
        isAccessibleForFree: true,
      }),

      ...(keywords.length > 0 && {
        keywords: keywords.join(", "),
      }),
    },
  ];

  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      url,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  if (article?.title && article.sections?.length) {
    graph.push({
      "@type": "Article",
      "@id": `${url}#article`,
      headline: article.title,
      description,
      url,
      mainEntityOfPage: {
        "@id": `${url}#webpage`,
      },
      author: {
        "@type": "Organization",
        name: "Liebess",
      },
      publisher: {
        "@type": "Organization",
        name: "Liebess",
        url: `${BASE_URL}/`,
      },
      articleBody: article.sections
        .map((section) => `${section.heading}\n${section.content}`)
        .join("\n\n"),
    });
  }

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  }).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />

      <div className="liebess-tool-wrapper">
        {tool.receiveSlug === true ? (
          <ToolComponent slug={slug} />
        ) : (
          <ToolComponent />
        )}
      </div>
    </>
  );
}
