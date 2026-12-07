
"use client";

import React, { useState, useRef } from "react";
import * as pdfjsLib from "pdfjs-dist";
import JSZip from "jszip";

import "./pdf-to-image.css";
import { translations, Language } from "./i18n";
import { TranslationKeys } from "./i18n/en";

// PDF.js worker: local npm package
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

type PageState = {
  pageNum: number;
  rotation: number;
  selected: boolean;
  thumbUrl: string | null;
};

type UploadedFile = {
  id: string;
  file: File;
  name: string;
  size: number;
  pdfDoc: pdfjsLib.PDFDocumentProxy | null;
  numPages: number;
  pageStates: PageState[];
};

type ConvertedImage = {
  blob: Blob;
  dataUrl: string;
  name: string;
  size: number;
  width: number;
  height: number;
};

export default function PdfToImageTool() {
  const [lang, setLang] = useState<Language>("en");

  const t: TranslationKeys = (
    translations[lang] || translations.en
  ) as TranslationKeys;

  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [activeFileId, setActiveFileId] = useState<string | null>(null);
  const [currentDpi, setCurrentDpi] = useState<number>(150);
  const [quality, setQuality] = useState<number>(90);
  const [format, setFormat] = useState<string>("image/jpeg");
  const [convertedImages, setConvertedImages] = useState<ConvertedImage[]>([]);
  const [isConverting, setIsConverting] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [progressText, setProgressText] = useState<string>("");
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [isDropActive, setIsDropActive] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeFile = uploadedFiles.find(
    (f) => f.id === activeFileId
  );

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 B";

    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return (
      parseFloat((bytes / Math.pow(k, i)).toFixed(2)) +
      " " +
      sizes[i]
    );
  };

  const handleFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFiles = e.target.files;

    if (!selectedFiles) return;

    const files = Array.from(selectedFiles).filter(
      (file) =>
        file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf")
    );

    if (files.length === 0) return;

    for (const file of files) {
      const id = Math.random().toString(36).substring(2);

      const entry: UploadedFile = {
        id,
        file,
        name: file.name.replace(/\.pdf$/i, ""),
        size: file.size,
        pdfDoc: null,
        numPages: 0,
        pageStates: [],
      };

      setUploadedFiles((prev) => [...prev, entry]);

      setActiveFileId((prev) => prev ?? id);

      try {
        const arrayBuffer = await file.arrayBuffer();

        const pdf = await pdfjsLib.getDocument({
          data: new Uint8Array(arrayBuffer),
        }).promise;

        const pageStates: PageState[] = Array.from(
          { length: pdf.numPages },
          (_, i) => ({
            pageNum: i + 1,
            rotation: 0,
            selected: true,
            thumbUrl: null,
          })
        );

        const updatedEntry: UploadedFile = {
          ...entry,
          pdfDoc: pdf,
          numPages: pdf.numPages,
          pageStates,
        };

        setUploadedFiles((prev) =>
          prev.map((item) =>
            item.id === id ? updatedEntry : item
          )
        );

        // Generate page thumbnails
        for (let i = 0; i < pageStates.length; i++) {
          const page = await pdf.getPage(i + 1);

          const viewport = page.getViewport({
            scale: 0.22,
          });

          const canvas = document.createElement("canvas");

          canvas.width = Math.ceil(viewport.width);
          canvas.height = Math.ceil(viewport.height);

          const ctx = canvas.getContext("2d");

          if (ctx) {
            await page.render({
              canvas,
              canvasContext: ctx,
              viewport,
            }).promise;

            const thumbUrl = canvas.toDataURL(
              "image/jpeg",
              0.55
            );

            pageStates[i] = {
              ...pageStates[i],
              thumbUrl,
            };

            setUploadedFiles((prev) =>
              prev.map((item) =>
                item.id === id
                  ? {
                      ...item,
                      pageStates: [...pageStates],
                    }
                  : item
              )
            );
          }

          canvas.width = 0;
          canvas.height = 0;
        }
      } catch (error) {
        console.error("Error loading PDF:", error);

        setUploadedFiles((prev) =>
          prev.filter((item) => item.id !== id)
        );

        alert(
          "Unable to load this PDF. Please check the file and try again."
        );
      }
    }

    // Allow selecting the same file again
    e.target.value = "";
  };

  const updatePageSelection = (
    fileId: string,
    pageIndex: number,
    selected: boolean
  ) => {
    setUploadedFiles((prev) =>
      prev.map((file) =>
        file.id === fileId
          ? {
              ...file,
              pageStates: file.pageStates.map((page, index) =>
                index === pageIndex
                  ? { ...page, selected }
                  : page
              ),
            }
          : file
      )
    );
  };

  const startConversion = async () => {
    if (!activeFile || !activeFile.pdfDoc) return;

    const selectedStates = activeFile.pageStates.filter(
      (state) => state.selected
    );

    if (selectedStates.length === 0) {
      alert("Please select at least one PDF page.");
      return;
    }

    setIsConverting(true);
    setProgress(0);
    setConvertedImages([]);

    try {
      const results: ConvertedImage[] = [];
      const scale = currentDpi / 72;

      for (let i = 0; i < selectedStates.length; i++) {
        const state = selectedStates[i];

        setProgress(
          Math.round(((i + 1) / selectedStates.length) * 100)
        );

        setProgressText(
          `Converting page ${state.pageNum} (${i + 1}/${selectedStates.length})...`
        );

        const page = await activeFile.pdfDoc.getPage(
          state.pageNum
        );

        const viewport = page.getViewport({
          scale,
          rotation: state.rotation,
        });

        const canvas = document.createElement("canvas");

        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);

        const ctx = canvas.getContext("2d");

        if (!ctx) {
          throw new Error("Unable to create canvas context.");
        }

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        await page.render({
          canvas,
          canvasContext: ctx,
          viewport,
        }).promise;

        const mime = format;

        const q =
          format === "image/png"
            ? undefined
            : quality / 100;

        const blob = await new Promise<Blob>(
          (resolve, reject) => {
            canvas.toBlob(
              (result) => {
                if (result) {
                  resolve(result);
                } else {
                  reject(
                    new Error("Image conversion failed.")
                  );
                }
              },
              mime,
              q
            );
          }
        );

        const dataUrl = canvas.toDataURL(mime, q);

        const ext =
          format === "image/jpeg"
            ? "jpg"
            : format === "image/png"
              ? "png"
              : "webp";

        const fname = `${activeFile.name}-page-${state.pageNum}.${ext}`;

        results.push({
          blob,
          dataUrl,
          name: fname,
          size: blob.size,
          width: canvas.width,
          height: canvas.height,
        });

        canvas.width = 0;
        canvas.height = 0;
      }

      setConvertedImages(results);
      setProgress(100);
    } catch (error) {
      console.error("Conversion error:", error);

      alert(
        "Something went wrong during conversion. Please try again."
      );
    } finally {
      setIsConverting(false);
    }
  };

  const downloadImage = (img: ConvertedImage) => {
    const url = URL.createObjectURL(img.blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = img.name;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const downloadZip = async () => {
    if (convertedImages.length === 0) return;

    try {
      const zip = new JSZip();

      convertedImages.forEach((img) => {
        zip.file(img.name, img.blob);
      });

      const content = await zip.generateAsync({
        type: "blob",
      });

      const url = URL.createObjectURL(content);

      const link = document.createElement("a");

      link.href = url;
      link.download = `${
        activeFile ? activeFile.name : "converted"
      }-images.zip`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      console.error("ZIP download error:", error);

      alert("Unable to create ZIP file. Please try again.");
    }
  };

  const clearAll = () => {
    setUploadedFiles([]);
    setActiveFileId(null);
    setConvertedImages([]);
    setProgress(0);
    setProgressText("");
  };

  return (
    <div className="pdf-to-image-tool">
      {/* Top Language Dropdown Selector */}
      <div className="max-container lang-select-wrapper">
        <select
          value={lang}
          onChange={(e) =>
            setLang(e.target.value as Language)
          }
          className="lang-select"
        >
          <option value="en">English</option>
          <option value="de">Deutsch (German)</option>
          <option value="fr">Français (French)</option>
          <option value="it">Italiano (Italian)</option>
          <option value="da">Dansk (Danish)</option>
          <option value="no">Norsk (Norwegian)</option>
          <option value="ga">Gaeilge (Irish)</option>
          <option value="lb">Lëtzebuergesch (Luxembourgish)</option>
          <option value="fi">Suomi (Finnish)</option>
          <option value="sv">Svenska (Swedish)</option>
          <option value="nl">Nederlands (Dutch)</option>
          <option value="is">Íslenska (Icelandic)</option>
          <option value="bn">বাংলা (Bengali)</option>
          <option value="ar">العربية (Arabic)</option>
          <option value="es">Español (Spanish)</option>
          <option value="pt">Português (Portuguese)</option>
          <option value="hi">हिन्दी (Hindi)</option>
        </select>
      </div>

      {/* Header */}
      <header className="max-container">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
          }}
        >
          <div className="header-icon">
            <i className="fas fa-file-pdf"></i>
          </div>

          <div>
            <h1
              style={{
                fontSize: "1.25rem",
                fontWeight: "bold",
                margin: 0,
                color: "#111827",
              }}
            >
              {t.title}
            </h1>

            <p
              style={{
                fontSize: "0.75rem",
                color: "#6b7280",
                margin: 0,
              }}
            >
              {t.subtitle}
            </p>
          </div>
        </div>
      </header>

      <div
        className="max-container"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
        }}
      >
        {/* Upload Zone */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDropActive(true);
          }}
          onDragLeave={() => setIsDropActive(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDropActive(false);

            const files = e.dataTransfer.files;

            if (files.length > 0) {
              const input = fileInputRef.current;

              if (input) {
                const dataTransfer = new DataTransfer();

                Array.from(files).forEach((file) => {
                  dataTransfer.items.add(file);
                });

                input.files = dataTransfer.files;

                input.dispatchEvent(
                  new Event("change", { bubbles: true })
                );
              }
            }
          }}
          className={`drop-zone ${
            isDropActive ? "drop-zone-active" : ""
          }`}
        >
          <input
            type="file"
            ref={fileInputRef}
            accept="application/pdf,.pdf"
            multiple
            onChange={handleFileChange}
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0,
              cursor: "pointer",
            }}
          />

          <div style={{ pointerEvents: "none" }}>
            <div
              style={{
                width: "4rem",
                height: "4rem",
                margin: "0 auto 1rem auto",
                borderRadius: "1rem",
                backgroundColor: "#f1f5f9",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <i
                className="fas fa-cloud-upload-alt"
                style={{
                  fontSize: "1.75rem",
                  color: "#2563eb",
                }}
              ></i>
            </div>

            <h2
              style={{
                fontSize: "1.125rem",
                fontWeight: 600,
                marginBottom: "0.25rem",
                color: "#111827",
              }}
            >
              {t.uploadTitle}
            </h2>

            <p
              style={{
                color: "#6b7280",
                fontSize: "0.875rem",
                marginBottom: "1rem",
              }}
            >
              {t.uploadDesc}
            </p>

            <button
              type="button"
              style={{
                padding: "0.625rem 1.25rem",
                backgroundColor: "#2563eb",
                color: "#fff",
                border: "none",
                borderRadius: "0.5rem",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              <i
                className="fas fa-folder-open"
                style={{ marginRight: "0.5rem" }}
              ></i>
              {t.browseFiles}
            </button>
          </div>
        </div>

        {/* Uploaded Files List */}
        {uploadedFiles.length > 0 && (
          <div className="card">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "0.75rem",
              }}
            >
              <h3
                style={{
                  fontSize: "1rem",
                  fontWeight: 600,
                  margin: 0,
                  color: "#111827",
                }}
              >
                <i
                  className="fas fa-file-pdf"
                  style={{
                    marginRight: "0.5rem",
                    color: "#2563eb",
                  }}
                ></i>
                {t.uploadedPdfs}
              </h3>

              <button
                onClick={clearAll}
                style={{
                  background: "none",
                  border: "none",
                  color: "#dc2626",
                  cursor: "pointer",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                }}
              >
                <i
                  className="fas fa-trash-alt"
                  style={{ marginRight: "0.25rem" }}
                ></i>
                {t.clearAll}
              </button>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
              }}
            >
              {uploadedFiles.map((f) => (
                <div
                  key={f.id}
                  onClick={() => {
                    setActiveFileId(f.id);
                    setConvertedImages([]);
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0.75rem",
                    borderRadius: "0.75rem",
                    backgroundColor: "#f8fafc",
                    border: `1px solid ${
                      f.id === activeFileId
                        ? "#2563eb"
                        : "#e2e8f0"
                    }`,
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                    }}
                  >
                    <i
                      className="fas fa-file-pdf"
                      style={{
                        color: "#dc2626",
                        fontSize: "1.25rem",
                      }}
                    ></i>

                    <div>
                      <div
                        style={{
                          fontWeight: 500,
                          fontSize: "0.875rem",
                          color: "#111827",
                        }}
                      >
                        {f.file.name}
                      </div>

                      <div
                        style={{
                          fontSize: "0.75rem",
                          color: "#6b7280",
                        }}
                      >
                        {formatBytes(f.size)} •{" "}
                        {f.numPages || "..."} pages
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Workspace */}
        {activeFile && (
          <div className="grid-layout">
            <div
              className="col-span-8"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1.5rem",
              }}
            >
              <div className="card">
                <h3
                  style={{
                    fontSize: "1rem",
                    fontWeight: 600,
                    marginBottom: "1rem",
                    color: "#111827",
                  }}
                >
                  <i
                    className="fas fa-th-large"
                    style={{
                      marginRight: "0.5rem",
                      color: "#2563eb",
                    }}
                  ></i>
                  {t.pagePreview}
                </h3>

                <div
                  className="scrollbar-thin"
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fill, minmax(110px, 1fr))",
                    gap: "0.75rem",
                    maxHeight: "400px",
                    overflowY: "auto",
                    padding: "0.25rem",
                  }}
                >
                  {activeFile.pageStates.map(
                    (state, idx) => (
                      <div
                        key={idx}
                        className="page-thumb"
                        style={{
                          borderRadius: "0.75rem",
                          border: "1px solid #cbd5e1",
                          backgroundColor: "#f8fafc",
                          padding: "0.5rem",
                        }}
                      >
                        <div
                          style={{
                            aspectRatio: "3/4",
                            backgroundColor: "#ffffff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            overflow: "hidden",
                            marginBottom: "0.5rem",
                            borderRadius: "0.375rem",
                            border: "1px solid #e2e8f0",
                          }}
                        >
                          {state.thumbUrl ? (
                            <img
                              src={state.thumbUrl}
                              style={{
                                objectFit: "contain",
                                height: "100%",
                                width: "100%",
                              }}
                              alt={`Page ${state.pageNum}`}
                            />
                          ) : (
                            "..."
                          )}
                        </div>

                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={state.selected}
                            onChange={(e) =>
                              updatePageSelection(
                                activeFile.id,
                                idx,
                                e.target.checked
                              )
                            }
                            style={{ accentColor: "#2563eb" }}
                          />

                          <span
                            style={{
                              fontSize: "0.75rem",
                              color: "#4b5563",
                            }}
                          >
                            Page {state.pageNum}
                          </span>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Converted Images */}
              {convertedImages.length > 0 && (
                <div
                  className="card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                  }}
                >
                  <h3
                    style={{
                      fontSize: "1rem",
                      fontWeight: 600,
                      margin: 0,
                      color: "#111827",
                    }}
                  >
                    <i
                      className="fas fa-images"
                      style={{
                        marginRight: "0.5rem",
                        color: "#059669",
                      }}
                    ></i>
                    {t.convertedImages}
                  </h3>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fill, minmax(130px, 1fr))",
                      gap: "0.75rem",
                    }}
                  >
                    {convertedImages.map((img, idx) => (
                      <div
                        key={idx}
                        style={{
                          backgroundColor: "#f8fafc",
                          border: "1px solid #cbd5e1",
                          borderRadius: "0.75rem",
                          padding: "0.5rem",
                        }}
                      >
                        <div
                          style={{
                            aspectRatio: "3/4",
                            backgroundColor: "#ffffff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            overflow: "hidden",
                            marginBottom: "0.5rem",
                            borderRadius: "0.375rem",
                            border: "1px solid #e2e8f0",
                          }}
                        >
                          <img
                            src={img.dataUrl}
                            style={{
                              objectFit: "contain",
                              height: "100%",
                              width: "100%",
                            }}
                            alt={img.name}
                          />
                        </div>

                        <div
                          style={{
                            fontSize: "0.75rem",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            marginBottom: "0.5rem",
                            color: "#1f2937",
                          }}
                        >
                          {img.name}
                        </div>

                        <button
                          type="button"
                          onClick={() => downloadImage(img)}
                          style={{
                            display: "block",
                            width: "100%",
                            textAlign: "center",
                            fontSize: "0.75rem",
                            padding: "0.375rem",
                            backgroundColor: "#2563eb",
                            color: "#fff",
                            border: "none",
                            borderRadius: "0.375rem",
                            cursor: "pointer",
                          }}
                        >
                          <i className="fas fa-download"></i>{" "}
                          {t.download}
                        </button>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={downloadZip}
                    style={{
                      width: "100%",
                      padding: "0.75rem",
                      backgroundColor: "#059669",
                      color: "#fff",
                      border: "none",
                      borderRadius: "0.75rem",
                      fontWeight: 500,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <i className="fas fa-file-archive"></i>{" "}
                    {t.downloadAllZip}
                  </button>
                </div>
              )}
            </div>

            {/* Sidebar Settings */}
            <div className="col-span-4">
              <div
                className="card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.25rem",
                  position: "sticky",
                  top: "1.5rem",
                }}
              >
                <h3
                  style={{
                    fontSize: "1rem",
                    fontWeight: 600,
                    borderBottom: "1px solid #e2e8f0",
                    paddingBottom: "0.75rem",
                    margin: 0,
                    color: "#111827",
                  }}
                >
                  <i
                    className="fas fa-sliders-h"
                    style={{
                      marginRight: "0.5rem",
                      color: "#2563eb",
                    }}
                  ></i>
                  {t.settings}
                </h3>

                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "0.875rem",
                      fontWeight: 500,
                      marginBottom: "0.5rem",
                      color: "#374151",
                    }}
                  >
                    {t.outputFormat}
                  </label>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, 1fr)",
                      gap: "0.5rem",
                    }}
                  >
                    {[
                      "image/jpeg",
                      "image/png",
                      "image/webp",
                    ].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setFormat(m)}
                        style={{
                          padding: "0.5rem",
                          borderRadius: "0.5rem",
                          border: `1px solid ${
                            format === m
                              ? "#2563eb"
                              : "#cbd5e1"
                          }`,
                          backgroundColor:
                            format === m
                              ? "#eff6ff"
                              : "transparent",
                          color:
                            format === m
                              ? "#1d4ed8"
                              : "#374151",
                          fontSize: "0.75rem",
                          fontWeight: 500,
                          cursor: "pointer",
                          textTransform: "uppercase",
                        }}
                      >
                        {m.split("/")[1]}
                      </button>
                    ))}
                  </div>
                </div>

                {format !== "image/png" && (
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "0.875rem",
                        fontWeight: 500,
                        marginBottom: "0.5rem",
                        color: "#374151",
                      }}
                    >
                      {t.imageQuality}{" "}
                      <span style={{ color: "#2563eb" }}>
                        {quality}%
                      </span>
                    </label>

                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={quality}
                      onChange={(e) =>
                        setQuality(Number(e.target.value))
                      }
                      style={{
                        width: "100%",
                        accentColor: "#2563eb",
                      }}
                    />
                  </div>
                )}

                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "0.875rem",
                      fontWeight: 500,
                      marginBottom: "0.5rem",
                      color: "#374151",
                    }}
                  >
                    {t.resolutionDpi}
                  </label>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(4, 1fr)",
                      gap: "0.5rem",
                    }}
                  >
                    {[72, 150, 300, 600].map((dpi) => (
                      <button
                        key={dpi}
                        type="button"
                        onClick={() => setCurrentDpi(dpi)}
                        style={{
                          padding: "0.5rem",
                          borderRadius: "0.5rem",
                          border: `1px solid ${
                            currentDpi === dpi
                              ? "#2563eb"
                              : "#cbd5e1"
                          }`,
                          backgroundColor:
                            currentDpi === dpi
                              ? "#eff6ff"
                              : "transparent",
                          color:
                            currentDpi === dpi
                              ? "#1d4ed8"
                              : "#374151",
                          fontSize: "0.75rem",
                          cursor: "pointer",
                        }}
                      >
                        {dpi}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={startConversion}
                  disabled={
                    isConverting || !activeFile?.pdfDoc
                  }
                  className="btn-primary"
                >
                  <i className="fas fa-magic"></i>

                  <span>
                    {isConverting
                      ? t.converting
                      : t.convertToImages}
                  </span>
                </button>

                {isConverting && (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.25rem",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: "0.75rem",
                        color: "#6b7280",
                      }}
                    >
                      <span>{progressText}</span>
                      <span>{progress}%</span>
                    </div>

                    <div
                      style={{
                        height: "0.5rem",
                        backgroundColor: "#e2e8f0",
                        borderRadius: "9999px",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          backgroundColor: "#2563eb",
                          width: `${progress}%`,
                          transition: "width 0.3s ease",
                        }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* FAQ Section */}
        <section
          className="card"
          style={{ marginTop: "1.5rem" }}
        >
          <h2
            style={{
              fontSize: "1.125rem",
              fontWeight: "bold",
              marginBottom: "1rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              color: "#111827",
            }}
          >
            <i
              className="fas fa-question-circle"
              style={{ color: "#2563eb" }}
            ></i>{" "}
            {t.faqTitle}
          </h2>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            {t.faqs.map((faq: any, idx: number) => {
              const isOpen = activeFaq === idx;

              return (
                <div
                  key={idx}
                  style={{
                    borderBottom:
                      idx !== t.faqs.length - 1
                        ? "1px solid #e2e8f0"
                        : "none",
                  }}
                >
                  <h2
                    style={{
                      margin: 0,
                      fontSize: "inherit",
                      fontWeight: "inherit",
                    }}
                  >
                    <button
                      onClick={() =>
                        setActiveFaq(isOpen ? null : idx)
                      }
                      aria-expanded={isOpen}
                      style={{
                        width: "100%",
                        padding: "1rem 0.5rem",
                        textAlign: "left",
                        fontWeight: 600,
                        fontSize: "0.95rem",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        backgroundColor: "transparent",
                        border: "none",
                        color: "#111827",
                        cursor: "pointer",
                      }}
                    >
                      <span>{faq.q}</span>

                      <div
                        style={{
                          width: "2rem",
                          height: "2rem",
                          borderRadius: "50%",
                          backgroundColor: "#f1f5f9",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          transition: "transform 0.2s",
                        }}
                      >
                        <i
                          className="fas fa-chevron-down"
                          style={{
                            fontSize: "0.75rem",
                            color: "#01050a",
                            transform: isOpen
                              ? "rotate(180deg)"
                              : "rotate(0deg)",
                            transition: "transform 0.2s",
                          }}
                        ></i>
                      </div>
                    </button>
                  </h2>

                  {isOpen && (
                    <div
                      style={{
                        padding: "0 0.5rem 1rem 0.5rem",
                        fontSize: "0.85rem",
                        color: "#4b5563",
                        lineHeight: "1.6",
                      }}
                    >
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
