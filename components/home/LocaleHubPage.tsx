
import Link from "next/link";
import type { ToolDefinition } from "@/lib/tools/types";
import "./LocaleHubPage.css";

type Props = {
  locale: string;
  title: string;
  description: string;
  tools: Record<string, ToolDefinition>;
};

export default function LocaleHubPage({
  locale,
  title,
  description,
  tools,
}: Props) {
  const entries = Object.entries(tools);

  return (
    <main className="locale-hub">
      <div className="locale-hub-container">
        <header className="locale-hub-header">
          <h1>{title}</h1>
          <p>{description}</p>
          <span>{entries.length} Online Tools</span>
        </header>

        {entries.length > 0 ? (
          <section className="locale-hub-grid" aria-label={title}>
            {entries.map(([slug, tool]) => (
              <Link
                key={slug}
                href={locale ? `/${locale}/${slug}` : `/${slug}`}
                className="locale-hub-card"
              >
                <h2>{tool.title}</h2>
                <p>{tool.description}</p>
                <span>Open Tool →</span>
              </Link>
            ))}
          </section>
        ) : (
          <p className="locale-hub-empty">
            Tools are coming soon.
          </p>
        )}
      </div>
    </main>
  );
}
