
"use client";

import { useState } from "react";
import "./style.css";

import {
  motivationalMessagesAboutLifeQuotes,
} from "@/lib/tools/all-quotes/motivational-messages-about-life/quotes";

export default function MotivationalMessagesAboutLife() {
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const copyQuote = async (quote: string, id: number) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(quote);
      } else {
        const textarea = document.createElement("textarea");

        textarea.value = quote;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";

        document.body.appendChild(textarea);
        textarea.select();

        const successful = document.execCommand("copy");
        document.body.removeChild(textarea);

        if (!successful) {
          throw new Error("Copy failed");
        }
      }

      setCopiedId(id);

      window.setTimeout(() => {
        setCopiedId((current) => current === id ? null : current);
      }, 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <main className="motivational-life-container">
      <header className="motivational-life-header">
        <h1>Motivational Messages About Life</h1>

        <p>
          Discover inspiring Motivational Messages About Life
          filled with wisdom, positivity, and meaningful lessons
          to encourage personal growth and a better future.
        </p>
      </header>

      <section className="motivational-life-content">
        <h2>Best Motivational Messages About Life</h2>

        <div className="motivational-life-list">
          {motivationalMessagesAboutLifeQuotes.map((quote) => (
            <article
              className="motivational-life-card"
              key={quote.id}
            >
              <span className="motivational-life-number">
                {quote.id}.
              </span>

              <p className="motivational-life-quote">
                {quote.text}
              </p>

              <div className="motivational-life-actions">
                <button
                  type="button"
                  onClick={() => copyQuote(quote.text, quote.id)}
                  className="motivational-life-button copy-button"
                  aria-label={`Copy motivational message ${quote.id}`}
                >
                  {copiedId === quote.id ? "Copied ✓" : "Copy"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
