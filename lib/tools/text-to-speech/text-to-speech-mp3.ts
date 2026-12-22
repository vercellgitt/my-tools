import type { ToolDefinition } from "@/lib/tools/types";

export const textToSpeechMp3: ToolDefinition = {
  title: "Online text to voice text to audio text to speech free",
  description:
    "Convert English text into natural AI speech " +
    "with male and female voices and download MP3.",

  slug: "online-text-to-voice-text-to-audio-text-to-speech",
  translationKey: "text-to-speech-mp3",
  isFree: true,

  keywords: [
    "text to speech",
    "text to speech mp3",
    "free text to speech",
    "AI text to speech",
    "text to voice",
    "text to audio",
    "text to speech converter",
    "download speech as mp3",
    "English text to speech",
    "male and female voice",
  ],

  seoConfig: {
    metaTitle:
      "Online text to voice text to audio text to speech free",

    metaDescription:
      "Free online AI text to speech and text to voice generator. Convert text to audio with natural AI voices, preview speech, and download MP3 files. Try it today!",

    h1Title: "Free AI Text to Speech MP3 Converter",

    introText:
      "Convert your English text into natural " +
      "AI-generated speech. Choose a voice, adjust " +
      "the speaking speed, and download your MP3.",

    faqs: [
      {
        question: "Is this text to speech tool free?",
        answer:
          "Yes. The tool generates speech in your browser " +
          "without requiring a paid API key.",
      },
      {
        question: "Can I download speech as MP3?",
        answer:
          "Yes. Generate the audio, preview it, " +
          "and select Download MP3.",
      },
      {
        question: "Does this tool support long text?",
        answer:
          "Yes. Long text is divided into smaller " +
          "sections and processed sequentially. " +
          "Available device memory may limit very large texts.",
      },
      {
        question: "Can I choose male and female voices?",
        answer:
          "Yes. American and British male and female " +
          "English voices are available.",
      },
      {
        question: "Do I need an API key?",
        answer:
          "No. The AI model runs locally in your browser " +
          "after downloading the required model files.",
      },
    ],
  },

  load: () =>
    import(
      "@/components/tools/text-to-speech-mp3"
    ),
};