"use client";

import { useEffect, useRef, useState } from "react";
import "./style.css";

type TTSModel = Awaited<
  ReturnType<
    typeof import("kokoro-js")["KokoroTTS"]["from_pretrained"]
  >
>;

const VOICES = [
  { id: "af_heart", name: "Heart", gender: "Female", accent: "American" },
  { id: "af_bella", name: "Bella", gender: "Female", accent: "American" },
  { id: "af_sarah", name: "Sarah", gender: "Female", accent: "American" },
  { id: "af_sky", name: "Sky", gender: "Female", accent: "American" },
  { id: "af_nicole", name: "Nicole", gender: "Female", accent: "American" },
  { id: "af_nova", name: "Nova", gender: "Female", accent: "American" },
  { id: "am_adam", name: "Adam", gender: "Male", accent: "American" },
  { id: "am_michael", name: "Michael", gender: "Male", accent: "American" },
  { id: "bf_emma", name: "Emma", gender: "Female", accent: "British" },
  { id: "bf_isabella", name: "Isabella", gender: "Female", accent: "British" },
  { id: "bm_george", name: "George", gender: "Male", accent: "British" },
  { id: "bm_lewis", name: "Lewis", gender: "Male", accent: "British" },
] as const;

type VoiceId = (typeof VOICES)[number]["id"];

function splitText(text: string): string[] {
  const words = text.trim().split(/\s+/);
  const chunks: string[] = [];
  let current = "";

  for (const word of words) {
    if (word.length > 220) {
      if (current) {
        chunks.push(current);
        current = "";
      }

      for (let i = 0; i < word.length; i += 220) {
        chunks.push(word.slice(i, i + 220));
      }

      continue;
    }

    if (current.length + word.length + 1 > 220) {
      if (current) chunks.push(current);
      current = word;
    } else {
      current += (current ? " " : "") + word;
    }
  }

  if (current) chunks.push(current);

  return chunks;
}

function VoiceIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M3 10v4M7 6v12M11 3v18M15 7v10M19 9v6M23 11v2" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8 5v14l12-7z" />
    </svg>
  );
}

export default function TextToSpeechMp3() {
  const [text, setText] = useState("");
  const [voice, setVoice] = useState<VoiceId>("af_heart");
  const [speed, setSpeed] = useState(1);

  const [filter, setFilter] = useState("All");
  const [accent, setAccent] = useState("All");

  const [busy, setBusy] = useState(false);
  const [previewing, setPreviewing] = useState<VoiceId | null>(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [audioUrl, setAudioUrl] = useState("");

  const modelRef = useRef<TTSModel | null>(null);
  const urlRef = useRef("");
  const previewUrlRef = useRef("");
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);
  const lockRef = useRef(false);
  const mountedRef = useRef(true);

  const words = text.trim()
    ? text.trim().split(/\s+/).length
    : 0;

  const selectedVoice = VOICES.find((v) => v.id === voice);

  const visibleVoices = VOICES.filter(
    (v) =>
      (filter === "All" || v.gender === filter) &&
      (accent === "All" || v.accent === accent)
  );

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;

      previewAudioRef.current?.pause();

      if (urlRef.current) {
        URL.revokeObjectURL(urlRef.current);
      }

      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  function clearResult() {
    if (urlRef.current) {
      URL.revokeObjectURL(urlRef.current);
      urlRef.current = "";
    }

    setAudioUrl("");
    setStatus("");
    setError("");
  }

  async function getModel(): Promise<TTSModel> {
    if (modelRef.current) return modelRef.current;

    setStatus(
      "Loading AI voice model. First use may take a few minutes..."
    );

    const { KokoroTTS } = await import("kokoro-js");

    const model = await KokoroTTS.from_pretrained(
      "onnx-community/Kokoro-82M-v1.0-ONNX",
      {
        dtype: "q8",
        device: "wasm",
      }
    );

    modelRef.current = model;
    return model;
  }

  async function previewVoice(id: VoiceId) {
    if (lockRef.current) return;

    lockRef.current = true;
    setPreviewing(id);
    setError("");

    previewAudioRef.current?.pause();

    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = "";
    }

    try {
      const model = await getModel();

      if (!mountedRef.current) return;

      setStatus("Preparing voice preview...");

      const sample = await model.generate(
        "Hello! Welcome to Liebess. This is a preview of my AI voice.",
        { voice: id, speed }
      );

      if (!mountedRef.current) return;

      const blob = sample.toBlob();
      const url = URL.createObjectURL(blob);

      previewUrlRef.current = url;

      const audio = new Audio(url);
      previewAudioRef.current = audio;

      setStatus("Playing voice preview.");

      audio.onended = () => {
        if (mountedRef.current) setStatus("");
      };

      await audio.play();
    } catch (err) {
      console.error("Voice preview error:", err);

      if (mountedRef.current) {
        setError(
          "Preview failed. Check your internet connection and try again."
        );
        setStatus("");
      }
    } finally {
      lockRef.current = false;

      if (mountedRef.current) setPreviewing(null);
    }
  }

  async function convertToMp3() {
    if (lockRef.current || !text.trim()) return;

    lockRef.current = true;
    setBusy(true);
    clearResult();

    previewAudioRef.current?.pause();

    try {
      const model = await getModel();

      if (!mountedRef.current) return;

      const { Mp3Encoder } = await import("@breezystack/lamejs");

      const chunks = splitText(text);
      const encoder = new Mp3Encoder(1, 24000, 128);
      const parts: ArrayBuffer[] = [];

      function addMp3Part(data: Uint8Array) {
        if (!data.length) return;

        const copy = new Uint8Array(data.length);
        copy.set(data);
        parts.push(copy.buffer);
      }

      for (let i = 0; i < chunks.length; i++) {
        if (!mountedRef.current) return;

        setStatus(
          `Generating your voice... (${i + 1} of ${chunks.length} parts)`
        );

        const audio = await model.generate(chunks[i], {
          voice,
          speed,
        });

        if (!mountedRef.current) return;

        if (audio.sampling_rate !== 24000) {
          throw new Error("Unexpected audio sample rate.");
        }

        const samples = audio.audio;

        for (let j = 0; j < samples.length; j += 1152) {
          const length = Math.min(1152, samples.length - j);
          const pcm = new Int16Array(length);

          for (let k = 0; k < length; k++) {
            const value = Math.max(
              -1,
              Math.min(1, samples[j + k])
            );

            pcm[k] = value < 0
              ? value * 32768
              : value * 32767;
          }

          addMp3Part(encoder.encodeBuffer(pcm));
        }

        await new Promise<void>((resolve) =>
          setTimeout(resolve, 0)
        );
      }

      setStatus("Finalizing your MP3 audio...");

      addMp3Part(encoder.flush());

      const blob = new Blob(parts, {
        type: "audio/mpeg",
      });

      if (!mountedRef.current) return;

      const url = URL.createObjectURL(blob);

      urlRef.current = url;
      setAudioUrl(url);
      setStatus("Success! Your MP3 is ready to download.");
    } catch (err) {
      console.error("Text to Speech error:", err);

      if (mountedRef.current) {
        setError(
          "Conversion failed. Check your internet connection and available device memory."
        );
        setStatus("");
      }
    } finally {
      lockRef.current = false;

      if (mountedRef.current) setBusy(false);
    }
  }

  function clearText() {
    if (busy || previewing) return;

    setText("");
    clearResult();
  }

  const locked = busy || previewing !== null;

  return (
    <section className="ttsmp3-02">
      <style>{`
        @keyframes ttsmp3Spin {
          to { transform: rotate(360deg); }
        }

        @keyframes ttsmp3Pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }

        .ttsmp3-02-loading {
          display: flex;
          align-items: center;
          gap: 14px;
          width: 100%;
          box-sizing: border-box;
          padding: 20px;
          margin: 20px 0 14px;
          border: 1px solid #93c5fd;
          border-radius: 16px;
          background: #eff6ff;
          color: #1e40af;
        }

        .ttsmp3-02-spinner {
          width: 34px;
          height: 34px;
          flex-shrink: 0;
          box-sizing: border-box;
          border: 4px solid #bfdbfe;
          border-top-color: #2563eb;
          border-radius: 50%;
          animation: ttsmp3Spin 0.85s linear infinite;
        }

        .ttsmp3-02-loading-text {
          font-size: 17px;
          font-weight: 700;
          animation: ttsmp3Pulse 1.5s ease-in-out infinite;
        }

        .ttsmp3-02-loading-note {
          margin-top: 5px;
          font-size: 13px;
          color: #475569;
        }

        @media (prefers-reduced-motion: reduce) {
          .ttsmp3-02-spinner,
          .ttsmp3-02-loading-text {
            animation: none;
          }
        }
      `}</style>

      <header className="ttsmp3-02-header">
        <div className="ttsmp3-02-logo">
          <VoiceIcon />
        </div>

        <div>
          <h1>Text To Speech AI Online Text To Voice Text To Audio Free</h1>
          <p>
            Generate natural English voices and download MP3 audio.
          </p>
        </div>
      </header>

      <div className="ttsmp3-02-editor">
        <div className="ttsmp3-02-section-title">
          <label htmlFor="ttsmp3-02-text">
            1. Text Editor
          </label>

          <button
            type="button"
            className="ttsmp3-02-clear"
            disabled={locked || !text}
            onClick={clearText}
          >
            Clear
          </button>
        </div>

        <textarea
          id="ttsmp3-02-text"
          value={text}
          disabled={locked}
          placeholder="Type or paste your English text here..."
          onChange={(e) => {
            setText(e.target.value);
            clearResult();
          }}
        />

        <div className="ttsmp3-02-counter">
          <span>Characters: {text.length.toLocaleString()}</span>
          <span>Words: {words.toLocaleString()}</span>
        </div>
      </div>

      <div className="ttsmp3-02-voices">
        <div className="ttsmp3-02-section-title">
          <h3>2. Choose AI Voice</h3>
        </div>

        <p className="ttsmp3-02-subtitle">
          Select a voice or listen to a sample before generating.
        </p>

        <div className="ttsmp3-02-filters">
          {["All", "Female", "Male"].map((item) => (
            <button
              key={item}
              type="button"
              disabled={locked}
              className={
                filter === item
                  ? "ttsmp3-02-filter active"
                  : "ttsmp3-02-filter"
              }
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="ttsmp3-02-accent">
          <label htmlFor="ttsmp3-02-accent">Accent</label>

          <select
            id="ttsmp3-02-accent"
            value={accent}
            disabled={locked}
            onChange={(e) => setAccent(e.target.value)}
          >
            <option value="All">All Accents</option>
            <option value="American">American English</option>
            <option value="British">British English</option>
          </select>
        </div>

        <div className="ttsmp3-02-voice-grid">
          {visibleVoices.map((item) => (
            <div
              key={item.id}
              className={
                voice === item.id
                  ? "ttsmp3-02-voice-card selected"
                  : "ttsmp3-02-voice-card"
              }
            >
              <button
                type="button"
                className="ttsmp3-02-voice-select"
                disabled={locked}
                aria-pressed={voice === item.id}
                onClick={() => {
                  setVoice(item.id);
                  clearResult();
                }}
              >
                <span
                  className={
                    item.gender === "Female"
                      ? "ttsmp3-02-avatar female"
                      : "ttsmp3-02-avatar male"
                  }
                >
                  {item.name.charAt(0)}
                </span>

                <span className="ttsmp3-02-voice-info">
                  <strong>{item.name}</strong>
                  <small>
                    {item.accent} · {item.gender}
                  </small>
                </span>
              </button>

              <button
                type="button"
                className="ttsmp3-02-preview"
                disabled={locked}
                aria-label={`Preview ${item.name} voice`}
                title={`Preview ${item.name}`}
                onClick={() => previewVoice(item.id)}
              >
                {previewing === item.id ? "..." : <PlayIcon />}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="ttsmp3-02-settings">
        <div className="ttsmp3-02-section-title">
          <h3>3. Voice Settings</h3>
        </div>

        <div className="ttsmp3-02-speed-label">
          <label htmlFor="ttsmp3-02-speed">
            Speech Speed
          </label>
          <strong>{speed.toFixed(1)}x</strong>
        </div>

        <input
          id="ttsmp3-02-speed"
          type="range"
          min="0.5"
          max="2"
          step="0.1"
          value={speed}
          disabled={locked}
          onChange={(e) => {
            setSpeed(Number(e.target.value));
            clearResult();
          }}
        />

        <div className="ttsmp3-02-counter">
          <span>Slow</span>
          <span>Normal: 1.0x</span>
          <span>Fast</span>
        </div>

        <p className="ttsmp3-02-selected">
          Selected voice: {selectedVoice?.name} · {selectedVoice?.accent}
        </p>
      </div>

      {busy && (
        <div
          className="ttsmp3-02-loading"
          role="status"
          aria-live="polite"
        >
          <div
            className="ttsmp3-02-spinner"
            aria-hidden="true"
          />

          <div>
            <div className="ttsmp3-02-loading-text">
              {status.startsWith("Loading")
                ? "Loading AI voice model..."
                : status.startsWith("Finalizing")
                ? "Preparing your MP3..."
                : "Generating your voice..."}
            </div>

            <div className="ttsmp3-02-loading-note">
              {status.startsWith("Loading")
                ? "First use may take a few minutes. Please wait."
                : "Please wait while your audio is being generated."}
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        className="ttsmp3-02-generate"
        disabled={locked || !text.trim()}
        onClick={convertToMp3}
      >
        <VoiceIcon />
        {busy ? "Generating Audio..." : "Generate Speech"}
      </button>

      {!busy && (
        <div
          className="ttsmp3-02-status"
          role="status"
          aria-live="polite"
        >
          {status}
        </div>
      )}

      {error && (
        <p className="ttsmp3-02-error" role="alert">
          {error}
        </p>
      )}

      {audioUrl && (
        <div className="ttsmp3-02-result">
          <h3>✓ Your MP3 is Ready</h3>

          <audio
            key={audioUrl}
            controls
            src={audioUrl}
            preload="metadata"
          />

          <a
            className="ttsmp3-02-download"
            href={audioUrl}
            download="liebess-ai-speech.mp3"
          >
            Download MP3
          </a>
        </div>
      )}

   <section className="ttsmp3-02-seo-content">
  <h2>Online Text to Voice and Text to Audio Converter</h2>

  <p>
    Use our online text to voice tool to convert written text
    into natural-sounding audio. This text to audio converter
    makes it easy to transform articles, notes, scripts, and
    everyday messages into spoken audio.
  </p>

  <p>
    Looking for a free text to speech online tool? Simply paste
    your text into the text box, select a voice, and generate
    speech without complicated settings. You can preview the
    result and download the audio as an MP3 file.
  </p>

  <p>
    Our text to voice converter provides a simple way to turn
    text into audio for listening, learning, content creation,
    and personal projects. The tool is designed to be easy to
    use directly from your browser.
  </p>

  <h2>AI Text to Speech and Free AI Voice Generator</h2>

  <p>
    Our AI text to speech tool uses artificial intelligence
    to generate natural-sounding voices from written content.
    The voice AI generator helps you create spoken audio
    without recording your own voice.
  </p>

  <p>
    Whether you need an AI voice generator free to use or a
    simple text to speech AI free tool, you can convert text
    into speech with just a few steps. Adjust the speaking
    speed and choose a voice that suits your content.
  </p>

  <p>
    This free AI voice generator works as a text to speech
    generator for creating MP3 audio. It is useful for
    educational materials, video narration, presentations,
    and other projects that require spoken content.
  </p>

  <h2>Text to Speech Voices and AI Voice Options</h2>

  <p>
    Explore different text to speech voices and select a
    voice that matches your needs. This AI voice text to
    speech tool lets you preview available voices before
    generating your final audio.
  </p>

  <p>
    Use the voice generator to create clear spoken audio
    from your written text. Whether you are looking for a
    text to voice generator for narration or a text to
    speech online tool for listening, you can adjust the
    available voice and speed settings.
  </p>

  <p>
    The text to speech AI system makes it easier to create
    audio for different purposes. Select your preferred
    voice, paste your text, and generate speech directly
    in your browser.
  </p>

  <h2>How to Convert Text to Speech Online for Free</h2>

  <p>
    To use this text to voice free tool, paste your text
    into the input area. Choose an available voice, adjust
    the speaking speed if needed, and click Generate Speech
    to start converting your text into audio.
  </p>

  <p>
    Once the audio is ready, listen to the generated speech
    and download the MP3 file. This text to voice converter
    is convenient for creating voiceovers, listening to
    documents, and preparing audio content.
  </p>

  <p>
    With this online text to speech tool, you can generate
    audio without installing additional software. Use the
    text to audio feature whenever you need to turn written
    content into a downloadable voice recording.
  </p>
</section>

    </section>

    
  );
  
}