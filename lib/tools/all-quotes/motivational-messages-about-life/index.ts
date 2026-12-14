
import type { ToolDefinition } from "../../types";

export const motivationalMessagesAboutLife: ToolDefinition = {
  title: "Motivational Messages About Life",
  description:
    "Discover inspiring Motivational Messages About Life. Read, copy and share positive messages.",

  slug: "motivational-messages-about-life",
  isFree: true,

  seoConfig: {
    metaTitle: "Motivational Messages About Life",
    metaDescription:
      "Discover 500 Motivational Messages About Life. Read inspiring quotes, positive thoughts and encouraging messages. Copy and share your favorites.",
    keywords: [
      "motivational messages about life",
      "motivational messages",
      "life motivation",
      "inspirational messages about life",
      "positive messages about life",
      "motivational life quotes",
    ],
    h1Title: "Motivational Messages About Life",
    faqs: [
      {
        question: "What are Motivational Messages About Life?",
        answer:
          "Motivational Messages About Life are inspiring words that encourage people to stay strong and overcome challenges.",
      },
      {
        question: "Can I copy Motivational Messages About Life?",
        answer:
          "Yes, every message has an individual Copy button.",
      },
      {
        question: "Can I share these motivational messages?",
        answer:
          "Yes, you can share messages using the Share, WhatsApp and Facebook buttons.",
      },
      {
        question: "How many motivational messages are available?",
        answer:
          "This page contains 500 motivational messages about life.",
      },
    ],
  },

  load: () =>
    import(
      "@/components/tools/all-quotes/motivational-messages-about-life"
    ),
};
