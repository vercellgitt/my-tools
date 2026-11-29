
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hindiToolsRegistry } from "@/lib/tools/hi";
import type { ToolDefinition } from "@/lib/tools/types";
import ToolRenderer, {
  createToolMetadata,
} from "@/lib/tools/page-utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = Object.keys(hindiToolsRegistry);

  return slugs.length
    ? slugs.map((slug) => ({ slug }))
    : [{ slug: "setup" }];
}

function getTool(slug: string): ToolDefinition | undefined {
  return hindiToolsRegistry[
    slug as keyof typeof hindiToolsRegistry
  ] as ToolDefinition | undefined;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);

  if (!tool) {
    return { title: "हिंदी टूल्स | Liebess" };
  }

  return createToolMetadata(tool, slug, "hi");
}

export default async function HindiToolPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = getTool(slug);

  if (tool) {
    return <ToolRenderer tool={tool} slug={slug} locale="hi" />;
  }

  if (slug !== "setup") notFound();

  return (
    <main>
      <h1>हिंदी टूल्स</h1>
      <p>नए हिंदी टूल्स जल्द ही उपलब्ध होंगे।</p>
    </main>
  );
}
