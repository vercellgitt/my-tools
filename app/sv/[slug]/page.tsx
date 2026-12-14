
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { swedishToolsRegistry } from "@/lib/tools/sv";
import type { ToolDefinition } from "@/lib/tools/types";
import ToolRenderer, {
  createToolMetadata,
} from "@/lib/tools/page-utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(swedishToolsRegistry).map((slug) => ({ slug }));
}

function getTool(slug: string): ToolDefinition | undefined {
  return swedishToolsRegistry[
    slug as keyof typeof swedishToolsRegistry
  ] as ToolDefinition | undefined;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);

  if (!tool) return { title: "Sidan hittades inte" };

  return createToolMetadata(tool, slug, "sv");
}

export default async function SwedishToolPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = getTool(slug);

  if (!tool) notFound();

  return <ToolRenderer tool={tool} slug={slug} locale="sv" />;
}
