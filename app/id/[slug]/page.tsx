
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { indonesianToolsRegistry } from "@/lib/tools/id";
import type { ToolDefinition } from "@/lib/tools/types";
import ToolRenderer, {
  createToolMetadata,
} from "@/lib/tools/page-utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = Object.keys(indonesianToolsRegistry);

  return slugs.length
    ? slugs.map((slug) => ({ slug }))
    : [{ slug: "setup" }];
}

function getTool(slug: string): ToolDefinition | undefined {
  return indonesianToolsRegistry[
    slug as keyof typeof indonesianToolsRegistry
  ] as ToolDefinition | undefined;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);

  if (!tool) {
    return { title: "Alat Bahasa Indonesia | Liebess" };
  }

  return createToolMetadata(tool, slug, "id");
}

export default async function IndonesianToolPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = getTool(slug);

  if (tool) {
    return <ToolRenderer tool={tool} slug={slug} locale="id" />;
  }

  if (slug !== "setup") notFound();

  return (
    <main>
      <h1>Alat Bahasa Indonesia</h1>
      <p>Alat-alat baru akan segera tersedia.</p>
    </main>
  );
}
