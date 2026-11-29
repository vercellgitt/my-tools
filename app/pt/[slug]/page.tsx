
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { portugueseToolsRegistry } from "@/lib/tools/pt";
import type { ToolDefinition } from "@/lib/tools/types";
import ToolRenderer, {
  createToolMetadata,
} from "@/lib/tools/page-utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = Object.keys(portugueseToolsRegistry);

  return slugs.length
    ? slugs.map((slug) => ({ slug }))
    : [{ slug: "setup" }];
}

function getTool(slug: string): ToolDefinition | undefined {
  return portugueseToolsRegistry[
    slug as keyof typeof portugueseToolsRegistry
  ] as ToolDefinition | undefined;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);

  if (!tool) {
    return { title: "Ferramentas em Português | Liebess" };
  }

  return createToolMetadata(tool, slug, "pt");
}

export default async function PortugueseToolPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = getTool(slug);

  if (tool) {
    return <ToolRenderer tool={tool} slug={slug} locale="pt" />;
  }

  if (slug !== "setup") notFound();

  return (
    <main>
      <h1>Ferramentas em Português</h1>
      <p>Novas ferramentas estarão disponíveis em breve.</p>
    </main>
  );
}
