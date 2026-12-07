"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import DOMPurify from "isomorphic-dompurify";
import { frPdfEnImageFaqs } from "./faq";
import "./style.css";

interface PageState {
  pageNum: number;
  rotation: number;
  selected: boolean;
  thumbUrl: string | null;
}

interface UploadedPdfFile {
  id: string;
  file: File;
  name: string;
  size: number;
  pdfDoc: any;
  numPages: number;
  pageStates: PageState[];
}

interface ConvertedImage {
  blob: Blob;
  dataUrl: string;
  name: string;
  pageNum: number;
  size: number;
  width: number;
  height: number;
}

type OutputFormat = "image/jpeg" | "image/png" | "image/webp" | "image/tiff";

// Encodage TIFF RGB non compressé natif (ultra rapide, sans dépendance lourde)
function canvasToTiffBlob(canvas: HTMLCanvasElement): Blob {
  const width = canvas.width;
  const height = canvas.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new Blob([], { type: "image/tiff" });

  const imgData = ctx.getImageData(0, 0, width, height).data;
  const rgbSize = width * height * 3;
  const headerSize = 8;
  const numEntries = 10;
  const ifdSize = 2 + numEntries * 12 + 4;
  const extraDataOffset = headerSize + ifdSize;
  const extraDataSize = 6 + 16; // BitsPerSample (6) + XResolution (8) + YResolution (8)
  const pixelOffset = extraDataOffset + extraDataSize;
  const totalSize = pixelOffset + rgbSize;

  const buffer = new ArrayBuffer(totalSize);
  const view = new DataView(buffer);
  const bytes = new Uint8Array(buffer);

  // Little-endian TIFF header ("II", 42, offset 8)
  view.setUint16(0, 0x4949, true);
  view.setUint16(2, 42, true);
  view.setUint32(4, headerSize, true);

  let pos = headerSize;
  view.setUint16(pos, numEntries, true);
  pos += 2;

  const writeTag = (tag: number, type: number, count: number, valOrOffset: number) => {
    view.setUint16(pos, tag, true);
    view.setUint16(pos + 2, type, true);
    view.setUint32(pos + 4, count, true);
    view.setUint32(pos + 8, valOrOffset, true);
    pos += 12;
  };

  writeTag(256, 4, 1, width); // ImageWidth
  writeTag(257, 4, 1, height); // ImageLength
  writeTag(258, 3, 3, extraDataOffset); // BitsPerSample
  writeTag(259, 3, 1, 1); // Compression = None
  writeTag(262, 3, 1, 2); // PhotometricInterpretation = RGB
  writeTag(273, 4, 1, pixelOffset); // StripOffsets
  writeTag(277, 3, 1, 3); // SamplesPerPixel = 3
  writeTag(278, 4, 1, height); // RowsPerStrip
  writeTag(279, 4, 1, rgbSize); // StripByteCounts
  writeTag(282, 5, 1, extraDataOffset + 6); // XResolution

  view.setUint32(pos, 0, true); // Next IFD = 0

  // Extra data
  view.setUint16(extraDataOffset, 8, true);
  view.setUint16(extraDataOffset + 2, 8, true);
  view.setUint16(extraDataOffset + 4, 8, true);
  view.setUint32(extraDataOffset + 6, 300, true);
  view.setUint32(extraDataOffset + 10, 1, true);

  // Pixels RGB
  let pIdx = pixelOffset;
  for (let i = 0; i < imgData.length; i += 4) {
    bytes[pIdx++] = imgData[i];
    bytes[pIdx++] = imgData[i + 1];
    bytes[pIdx++] = imgData[i + 2];
  }

  return new Blob([buffer], { type: "image/tiff" });
}

export default function PdfEnImageConverterFr() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedPdfFile[]>([]);
  const [activeFileId, setActiveFileId] = useState<string | null>(null);
  const [isDragActive, setIsDragActive] = useState(false);

  // Upload progress
  const [uploadProgress, setUploadProgress] = useState<{
    visible: boolean;
    pct: number;
    text: string;
  }>({ visible: false, pct: 0, text: "" });

  // Range inputs
  const [rangeStart, setRangeStart] = useState<number>(1);
  const [rangeEnd, setRangeEnd] = useState<number>(1);

  // Settings
  const [format, setFormat] = useState<OutputFormat>("image/jpeg");
  const [quality, setQuality] = useState<number>(90);
  const [currentDpi, setCurrentDpi] = useState<number>(150);
  const [customDpiInput, setCustomDpiInput] = useState<string>("");
  const [customWidth, setCustomWidth] = useState<string>("");
  const [customHeight, setCustomHeight] = useState<string>("");

  // Conversion state
  const [isConverting, setIsConverting] = useState<boolean>(false);
  const [convProgress, setConvProgress] = useState<{
    visible: boolean;
    pct: number;
    text: string;
  }>({ visible: false, pct: 0, text: "" });
  const [convertedImages, setConvertedImages] = useState<ConvertedImage[]>([]);
  const [outputTotalSize, setOutputTotalSize] = useState<string>("—");

  // Toast & FAQ Accordion
  const [toast, setToast] = useState<{
    visible: boolean;
    title: string;
    msg: string;
  }>({ visible: false, title: "", msg: "" });
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pdfjsRef = useRef<any>(null);

  const showToast = useCallback((title: string, msg: string, duration = 3200) => {
    setToast({ visible: true, title, msg });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, duration);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Chargement dynamique à la demande de pdfjs-dist pour un affichage initial < 1s
  const getPdfJs = async () => {
    if (pdfjsRef.current) return pdfjsRef.current;
    const pdfjs = await import("pdfjs-dist");
    pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.mjs`;
    pdfjsRef.current = pdfjs;
    return pdfjs;
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 o";
    const k = 1024;
    const sizes = ["o", "Ko", "Mo", "Go"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const generateId = () =>
    Date.now().toString(36) + Math.random().toString(36).slice(2);

  const activeFile = uploadedFiles.find((f) => f.id === activeFileId) || null;

  const generateThumbnails = async (
    pdfDoc: any,
    states: PageState[],
    onProgress: (done: number, total: number) => void
  ) => {
    const scale = 0.22;
    const total = states.length;
    const updatedStates = [...states];

    for (let i = 0; i < total; i++) {
      const state = updatedStates[i];
      try {
        const page = await pdfDoc.getPage(state.pageNum);
        const viewport = page.getViewport({ scale, rotation: state.rotation });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          await page.render({ canvasContext: ctx, viewport }).promise;
          state.thumbUrl = canvas.toDataURL("image/jpeg", 0.55);
        }
        canvas.width = 0;
        canvas.height = 0;
      } catch {
        // Ignorer les erreurs isolées de miniature
      }
      onProgress(i + 1, total);
    }
    return updatedStates;
  };

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const pdfFiles = Array.from(fileList).filter(
      (f) => f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf")
    );

    if (pdfFiles.length === 0) {
      showToast("Fichier invalide", "Veuillez sélectionner des fichiers PDF valides.");
      return;
    }

    const pdfjs = await getPdfJs();
    const newlyLoaded: UploadedPdfFile[] = [];

    for (let fi = 0; fi < pdfFiles.length; fi++) {
      const file = pdfFiles[fi];
      const id = generateId();
      const label = pdfFiles.length > 1 ? ` (${fi + 1}/${pdfFiles.length})` : "";

      setUploadProgress({
        visible: true,
        pct: 10,
        text: `Lecture de ${file.name}${label}...`
      });

      try {
        const arrayBuffer = await file.arrayBuffer();
        setUploadProgress({
          visible: true,
          pct: 45,
          text: `Analyse du PDF${label}...`
        });

        const pdfDoc = await pdfjs.getDocument({ data: arrayBuffer }).promise;
        const numPages = pdfDoc.numPages;
        const initialStates: PageState[] = Array.from(
          { length: numPages },
          (_, idx) => ({
            pageNum: idx + 1,
            rotation: 0,
            selected: true,
            thumbUrl: null
          })
        );

        const thumbStates = await generateThumbnails(
          pdfDoc,
          initialStates,
          (done, total) => {
            const pct = 65 + Math.round((done / total) * 33);
            setUploadProgress({
              visible: true,
              pct,
              text: `Génération des aperçus (${done}/${total})${label}...`
            });
          }
        );

        newlyLoaded.push({
          id,
          file,
          name: file.name.replace(/\.pdf$/i, ""),
          size: file.size,
          pdfDoc,
          numPages,
          pageStates: thumbStates
        });
      } catch {
        showToast("Échec du chargement", `Impossible de lire ${file.name}`);
      }
    }

    setUploadProgress({ visible: true, pct: 100, text: "Importation terminée" });
    setTimeout(() => {
      setUploadProgress({ visible: false, pct: 0, text: "" });
    }, 500);

    if (newlyLoaded.length > 0) {
      setUploadedFiles((prev) => {
        const combined = [...prev, ...newlyLoaded];
        if (!activeFileId) {
          const first = newlyLoaded[0];
          setActiveFileId(first.id);
          setRangeStart(1);
          setRangeEnd(first.numPages);
          setConvertedImages([]);
          setOutputTotalSize("—");
        }
        return combined;
      });
    }
  };

  const selectActiveFile = (file: UploadedPdfFile) => {
    setActiveFileId(file.id);
    setRangeStart(1);
    setRangeEnd(file.numPages);
    setConvertedImages([]);
    setOutputTotalSize("—");
  };

  const removeFile = (id: string) => {
    setUploadedFiles((prev) => {
      const remaining = prev.filter((f) => f.id !== id);
      if (activeFileId === id) {
        if (remaining.length > 0) {
          setActiveFileId(remaining[0].id);
          setRangeStart(1);
          setRangeEnd(remaining[0].numPages);
        } else {
          setActiveFileId(null);
        }
        setConvertedImages([]);
        setOutputTotalSize("—");
      }
      return remaining;
    });
  };

  const clearAllFiles = () => {
    setUploadedFiles([]);
    setActiveFileId(null);
    setConvertedImages([]);
    setOutputTotalSize("—");
  };

  const updateActivePageStates = (updater: (states: PageState[]) => PageState[]) => {
    if (!activeFileId) return;
    setUploadedFiles((prev) =>
      prev.map((f) =>
        f.id === activeFileId ? { ...f, pageStates: updater(f.pageStates) } : f
      )
    );
  };

  const togglePageSelect = (idx: number, checked: boolean) => {
    updateActivePageStates((states) =>
      states.map((s, i) => (i === idx ? { ...s, selected: checked } : s))
    );
  };

  const rotatePage = async (idx: number, deg: number) => {
    if (!activeFile) return;
    const state = activeFile.pageStates[idx];
    if (!state) return;

    const newRotation = (state.rotation + deg + 360) % 360;
    let newThumbUrl = state.thumbUrl;

    try {
      const page = await activeFile.pdfDoc.getPage(state.pageNum);
      const viewport = page.getViewport({ scale: 0.22, rotation: newRotation });
      const canvas = document.createElement("canvas");
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        await page.render({ canvasContext: ctx, viewport }).promise;
        newThumbUrl = canvas.toDataURL("image/jpeg", 0.55);
      }
      canvas.width = 0;
      canvas.height = 0;
    } catch {
      // Conserver l'ancienne miniature en cas d'échec
    }

    updateActivePageStates((states) =>
      states.map((s, i) =>
        i === idx ? { ...s, rotation: newRotation, thumbUrl: newThumbUrl } : s
      )
    );
  };

  const movePage = (idx: number, dir: number) => {
    updateActivePageStates((states) => {
      const newIdx = idx + dir;
      if (newIdx < 0 || newIdx >= states.length) return states;
      const copy = [...states];
      [copy[idx], copy[newIdx]] = [copy[newIdx], copy[idx]];
      return copy;
    });
  };

  const handleSelectAll = () => {
    updateActivePageStates((states) => states.map((s) => ({ ...s, selected: true })));
  };

  const handleDeselectAll = () => {
    updateActivePageStates((states) => states.map((s) => ({ ...s, selected: false })));
  };

  const handleApplyRange = () => {
    if (!activeFile) return;
    const s = Math.max(1, Math.min(rangeStart || 1, activeFile.numPages));
    const e = Math.max(s, Math.min(rangeEnd || activeFile.numPages, activeFile.numPages));
    setRangeStart(s);
    setRangeEnd(e);
    updateActivePageStates((states) =>
      states.map((st) => ({
        ...st,
        selected: st.pageNum >= s && st.pageNum <= e
      }))
    );
  };

  const handleApplyCustomDpi = () => {
    const val = parseInt(customDpiInput, 10);
    if (val >= 36 && val <= 1200) {
      setCurrentDpi(val);
    } else {
      showToast("DPI invalide", "Veuillez saisir une valeur entre 36 et 1200 DPI.");
    }
  };

  const startConversion = async () => {
    if (!activeFile || !activeFile.pdfDoc) return;
    const selectedStates = activeFile.pageStates.filter((s) => s.selected);
    if (selectedStates.length === 0) {
      showToast("Aucune page sélectionnée", "Veuillez sélectionner au moins une page.");
      return;
    }

    const q = quality / 100;
    const bgColor = "#ffffff";
    const cW = parseInt(customWidth, 10) || 0;
    const cH = parseInt(customHeight, 10) || 0;
    const scale = currentDpi / 72;

    setIsConverting(true);
    setConvProgress({ visible: true, pct: 0, text: "Préparation de la conversion..." });
    setConvertedImages([]);

    const results: ConvertedImage[] = [];
    let totalSize = 0;
    const extMap: Record<OutputFormat, string> = {
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp",
      "image/tiff": "tiff"
    };
    const ext = extMap[format];

    for (let i = 0; i < selectedStates.length; i++) {
      const state = selectedStates[i];
      const pct = Math.round((i / selectedStates.length) * 100);
      setConvProgress({
        visible: true,
        pct,
        text: `Conversion de la page ${state.pageNum} (${i + 1}/${selectedStates.length})...`
      });

      try {
        const page = await activeFile.pdfDoc.getPage(state.pageNum);
        const baseViewport = page.getViewport({ scale: 1, rotation: state.rotation });

        let outW: number;
        let outH: number;
        if (cW > 0 && cH > 0) {
          outW = cW;
          outH = cH;
        } else if (cW > 0) {
          outW = cW;
          outH = Math.round(cW * (baseViewport.height / baseViewport.width));
        } else if (cH > 0) {
          outH = cH;
          outW = Math.round(cH * (baseViewport.width / baseViewport.height));
        } else {
          const dpiViewport = page.getViewport({ scale, rotation: state.rotation });
          outW = Math.floor(dpiViewport.width);
          outH = Math.floor(dpiViewport.height);
        }

        const targetScale = outW / baseViewport.width;
        const renderViewport = page.getViewport({
          scale: targetScale,
          rotation: state.rotation
        });

        const canvas = document.createElement("canvas");
        canvas.width = outW;
        canvas.height = outH;
        const ctx = canvas.getContext("2d");

        if (ctx) {
          ctx.fillStyle = bgColor;
          ctx.fillRect(0, 0, outW, outH);

          const srcW = Math.floor(renderViewport.width);
          const srcH = Math.floor(renderViewport.height);

          if (srcW === outW && srcH === outH) {
            await page.render({
              canvasContext: ctx,
              viewport: renderViewport,
              background: bgColor
            }).promise;
          } else {
            const tmp = document.createElement("canvas");
            tmp.width = srcW;
            tmp.height = srcH;
            const tmpCtx = tmp.getContext("2d");
            if (tmpCtx) {
              tmpCtx.fillStyle = bgColor;
              tmpCtx.fillRect(0, 0, srcW, srcH);
              await page.render({
                canvasContext: tmpCtx,
                viewport: renderViewport,
                background: bgColor
              }).promise;
              ctx.drawImage(tmp, 0, 0, srcW, srcH, 0, 0, outW, outH);
            }
            tmp.width = 0;
            tmp.height = 0;
          }

          let blob: Blob | null = null;
          let dataUrl = "";

          if (format === "image/tiff") {
            blob = canvasToTiffBlob(canvas);
            dataUrl = canvas.toDataURL("image/png"); // Aperçu navigateur compatible
          } else {
            const qualityParam = format === "image/png" ? undefined : q;
            dataUrl = canvas.toDataURL(format, qualityParam);
            blob = await new Promise<Blob | null>((resolve) =>
              canvas.toBlob(resolve, format, qualityParam)
            );
          }

          if (blob) {
            const pageLabel = String(state.pageNum).padStart(
              String(activeFile.numPages).length,
              "0"
            );
            const fname = `${activeFile.name}-page-${pageLabel}.${ext}`;

            results.push({
              blob,
              dataUrl,
              name: fname,
              pageNum: state.pageNum,
              size: blob.size,
              width: outW,
              height: outH
            });
            totalSize += blob.size;
          }
        }

        canvas.width = 0;
        canvas.height = 0;
        if (page.cleanup) page.cleanup();
      } catch {
        // Poursuivre les pages suivantes
      }
    }

    setConvertedImages(results);
    setOutputTotalSize(formatBytes(totalSize));
    setConvProgress({
      visible: true,
      pct: 100,
      text: `Terminé ! ${results.length} image(s) prête(s).`
    });
    setIsConverting(false);
    showToast(
      "Conversion terminée",
      `${results.length} image(s) générée(s) avec succès.`
    );

    setTimeout(() => {
      setConvProgress({ visible: false, pct: 0, text: "" });
    }, 1800);
  };

  const triggerDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Téléchargement lancé", `Fichier enregistré : ${filename}`);
  };

  const handleDownloadZip = async () => {
    if (convertedImages.length === 0) return;
    const JSZipModule = await import("jszip");
    const JSZip = JSZipModule.default;
    const zip = new JSZip();

    convertedImages.forEach((img) => {
      zip.file(img.name, img.blob);
    });

    const content = await zip.generateAsync({
      type: "blob",
      compression: "DEFLATE",
      compressionOptions: { level: 6 }
    });
    const zipName = `${activeFile ? activeFile.name : "document"}-images.zip`;
    triggerDownload(content, zipName);
  };

  const selectedCount = activeFile
    ? activeFile.pageStates.filter((s) => s.selected).length
    : 0;

  return (
    <div className="pdf-en-imag-1">
      {/* Toast Notification */}
      {toast.visible && (
        <div
          className="pdf-en-imag-75"
          role="status"
          aria-live="polite"
        >
          <div>
            <div className="pdf-en-imag-76">{toast.title}</div>
            <div className="pdf-en-imag-77">{toast.msg}</div>
          </div>
        </div>
      )}

      {/* Header avec H1 principal */}
      <header className="pdf-en-imag-2">
        <div className="pdf-en-imag-3">
          <span className="pdf-en-imag-4">100 % Gratuit • Rapide • Sans Inscription</span>
          <h1 className="pdf-en-imag-5">
            Convertir un pdf en image - pdf en jpg pdf en png pdf en tiff
          </h1>
          <p className="pdf-en-imag-6">
            Transformez instantanément vos documents PDF en images haute définition directement dans votre navigateur, en toute confidentialité et sans filigrane.
          </p>
        </div>
      </header>

      <main className="pdf-en-imag-7">
        {/* Zone d'importation */}
        <section aria-label="Zone de téléchargement PDF">
          <div
            className={`pdf-en-imag-8 ${isDragActive ? "pdf-en-imag-9" : ""}`}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragActive(true);
            }}
            onDragLeave={() => setIsDragActive(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragActive(false);
              handleFiles(e.dataTransfer.files);
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf,.pdf"
              multiple
              aria-label="Sélectionner un ou plusieurs fichiers PDF à convertir en image"
              className="pdf-en-imag-10"
              onChange={(e) => {
                handleFiles(e.target.files);
                e.target.value = "";
              }}
            />
            <div className="pdf-en-imag-11" aria-hidden="true">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </div>
            <h2 className="pdf-en-imag-12">Importer vos fichiers PDF</h2>
            <p className="pdf-en-imag-13">
              Glissez-déposez vos documents ici ou cliquez pour parcourir • Plusieurs fichiers pris en charge
            </p>
            <span className="pdf-en-imag-14" aria-hidden="true">
              Choisir des fichiers PDF
            </span>
          </div>
        </section>

        {/* Barre de progression d'importation */}
        {uploadProgress.visible && (
          <div className="pdf-en-imag-15" role="progressbar" aria-valuenow={uploadProgress.pct} aria-valuemin={0} aria-valuemax={100}>
            <div className="pdf-en-imag-16">
              <span>{uploadProgress.text}</span>
              <span className="pdf-en-imag-17">{uploadProgress.pct}%</span>
            </div>
            <div className="pdf-en-imag-18">
              <div
                className="pdf-en-imag-19"
                style={{ width: `${uploadProgress.pct}%` }}
              />
            </div>
          </div>
        )}

        {/* Liste des fichiers importés */}
        {uploadedFiles.length > 0 && (
          <section className="pdf-en-imag-20" aria-label="Fichiers PDF importés">
            <div className="pdf-en-imag-21">
              <h2 className="pdf-en-imag-22">Fichiers PDF importés ({uploadedFiles.length})</h2>
              <button
                type="button"
                className="pdf-en-imag-23"
                onClick={clearAllFiles}
              >
                Tout effacer
              </button>
            </div>
            <div className="pdf-en-imag-24">
              {uploadedFiles.map((f) => (
                <div
                  key={f.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={f.id === activeFileId}
                  className={`pdf-en-imag-25 ${f.id === activeFileId ? "pdf-en-imag-26" : ""}`}
                  onClick={() => selectActiveFile(f)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      selectActiveFile(f);
                    }
                  }}
                >
                  <div className="pdf-en-imag-27" aria-hidden="true">PDF</div>
                  <div className="pdf-en-imag-28">
                    <div className="pdf-en-imag-29">{f.file.name}</div>
                    <div className="pdf-en-imag-30">
                      {formatBytes(f.size)} • {f.numPages} page(s)
                    </div>
                  </div>
                  <button
                    type="button"
                    className="pdf-en-imag-31"
                    aria-label={`Supprimer ${f.file.name}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFile(f.id);
                    }}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Espace de travail principal */}
        {activeFile && (
          <div className="pdf-en-imag-32">
            {/* Colonne gauche : Aperçu et Résultats */}
            <div className="pdf-en-imag-33">
              <section className="pdf-en-imag-34" aria-label="Aperçu et sélection des pages">
                <div className="pdf-en-imag-35">
                  <h2 className="pdf-en-imag-36">Aperçu et sélection des pages</h2>
                  <div className="pdf-en-imag-37">
                    <button
                      type="button"
                      className="pdf-en-imag-38"
                      onClick={handleSelectAll}
                    >
                      Tout sélectionner
                    </button>
                    <button
                      type="button"
                      className="pdf-en-imag-38"
                      onClick={handleDeselectAll}
                    >
                      Tout désélectionner
                    </button>
                    <div className="pdf-en-imag-39">
                      <label htmlFor="fr-range-start">Plage :</label>
                      <input
                        id="fr-range-start"
                        type="number"
                        min={1}
                        max={activeFile.numPages}
                        value={rangeStart}
                        onChange={(e) => setRangeStart(parseInt(e.target.value, 10) || 1)}
                        className="pdf-en-imag-40"
                        aria-label="Page de début"
                      />
                      <span>–</span>
                      <input
                        id="fr-range-end"
                        type="number"
                        min={1}
                        max={activeFile.numPages}
                        value={rangeEnd}
                        onChange={(e) => setRangeEnd(parseInt(e.target.value, 10) || 1)}
                        className="pdf-en-imag-40"
                        aria-label="Page de fin"
                      />
                      <button
                        type="button"
                        className="pdf-en-imag-41"
                        onClick={handleApplyRange}
                      >
                        Appliquer
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pdf-en-imag-42">
                  {activeFile.pageStates.map((state, idx) => (
                    <div
                      key={`${activeFile.id}-${state.pageNum}`}
                      className={`pdf-en-imag-43 ${state.selected ? "pdf-en-imag-44" : ""}`}
                    >
                      <div className="pdf-en-imag-45">
                        {state.thumbUrl ? (
                          <img
                            src={state.thumbUrl}
                            alt={`Aperçu de la page ${state.pageNum}`}
                            className="pdf-en-imag-46"
                          />
                        ) : (
                          <span>Chargement...</span>
                        )}
                        <input
                          type="checkbox"
                          checked={state.selected}
                          onChange={(e) => togglePageSelect(idx, e.target.checked)}
                          aria-label={`Sélectionner la page ${state.pageNum}`}
                          className="pdf-en-imag-47"
                        />
                        <span className="pdf-en-imag-48">{state.pageNum}</span>
                      </div>
                      <div className="pdf-en-imag-49">
                        <button
                          type="button"
                          className="pdf-en-imag-50"
                          onClick={() => rotatePage(idx, -90)}
                          aria-label={`Pivoter la page ${state.pageNum} à gauche`}
                          title="Pivoter à gauche"
                        >
                          ↺
                        </button>
                        <button
                          type="button"
                          className="pdf-en-imag-50"
                          onClick={() => movePage(idx, -1)}
                          disabled={idx === 0}
                          aria-label={`Déplacer la page ${state.pageNum} vers le haut`}
                          title="Monter"
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          className="pdf-en-imag-50"
                          onClick={() => movePage(idx, 1)}
                          disabled={idx === activeFile.pageStates.length - 1}
                          aria-label={`Déplacer la page ${state.pageNum} vers le bas`}
                          title="Descendre"
                        >
                          ↓
                        </button>
                        <button
                          type="button"
                          className="pdf-en-imag-50"
                          onClick={() => rotatePage(idx, 90)}
                          aria-label={`Pivoter la page ${state.pageNum} à droite`}
                          title="Pivoter à droite"
                        >
                          ↻
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="pdf-en-imag-51">
                  {selectedCount} sur {activeFile.numPages} page(s) sélectionnée(s)
                </p>
              </section>

              {/* Section des résultats convertis */}
              {convertedImages.length > 0 && (
                <section className="pdf-en-imag-34" aria-label="Images converties">
                  <h2 className="pdf-en-imag-36">
                    Images converties ({convertedImages.length})
                  </h2>
                  <div className="pdf-en-imag-52">
                    {convertedImages.map((img) => (
                      <div key={img.name} className="pdf-en-imag-53">
                        <div className="pdf-en-imag-54">
                          <img
                            src={img.dataUrl}
                            alt={img.name}
                            className="pdf-en-imag-46"
                          />
                        </div>
                        <div className="pdf-en-imag-55">
                          <div className="pdf-en-imag-56" title={img.name}>
                            {img.name}
                          </div>
                          <div className="pdf-en-imag-57">
                            {img.width}×{img.height} px • {formatBytes(img.size)}
                          </div>
                          <button
                            type="button"
                            className="pdf-en-imag-58"
                            onClick={() => triggerDownload(img.blob, img.name)}
                          >
                            Télécharger
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pdf-en-imag-59">
                    <button
                      type="button"
                      className="pdf-en-imag-60"
                      onClick={handleDownloadZip}
                    >
                      Tout télécharger en archive ZIP ({convertedImages.length} fichiers)
                    </button>
                  </div>
                </section>
              )}
            </div>

            {/* Colonne droite : Paramètres */}
            <aside className="pdf-en-imag-61" aria-label="Paramètres de conversion">
              <h2 className="pdf-en-imag-62">Paramètres de conversion</h2>

              {/* Format de sortie */}
              <div>
                <span className="pdf-en-imag-63" id="fr-format-label">
                  Format de sortie
                </span>
                <div className="pdf-en-imag-64" role="radiogroup" aria-labelledby="fr-format-label">
                  {(
                    [
                      { label: "JPG", value: "image/jpeg" },
                      { label: "PNG", value: "image/png" },
                      { label: "WEBP", value: "image/webp" },
                      { label: "TIFF", value: "image/tiff" }
                    ] as { label: string; value: OutputFormat }[]
                  ).map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      role="radio"
                      aria-checked={format === item.value}
                      className={`pdf-en-imag-65 ${format === item.value ? "pdf-en-imag-66" : ""}`}
                      onClick={() => setFormat(item.value)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Qualité d'image */}
              <div>
                <label htmlFor="fr-quality-slider" className="pdf-en-imag-63">
                  Qualité de l'image : <strong>{quality}%</strong>
                </label>
                <input
                  id="fr-quality-slider"
                  type="range"
                  min={10}
                  max={100}
                  value={quality}
                  onChange={(e) => setQuality(parseInt(e.target.value, 10))}
                  className="pdf-en-imag-67"
                />
                <div className="pdf-en-imag-68">
                  <span>Basse</span>
                  <span>Moyenne</span>
                  <span>Haute</span>
                </div>
              </div>

              {/* Résolution DPI */}
              <div>
                <span className="pdf-en-imag-63" id="fr-dpi-label">
                  Résolution (DPI)
                </span>
                <div className="pdf-en-imag-64" role="group" aria-labelledby="fr-dpi-label">
                  {[72, 150, 300, 600].map((dpi) => (
                    <button
                      key={dpi}
                      type="button"
                      aria-pressed={currentDpi === dpi}
                      className={`pdf-en-imag-65 ${currentDpi === dpi ? "pdf-en-imag-66" : ""}`}
                      onClick={() => {
                        setCurrentDpi(dpi);
                        setCustomDpiInput("");
                      }}
                    >
                      {dpi}
                    </button>
                  ))}
                </div>
                <div className="pdf-en-imag-69">
                  <input
                    type="number"
                    min={36}
                    max={1200}
                    placeholder="DPI personnalisé"
                    value={customDpiInput}
                    onChange={(e) => setCustomDpiInput(e.target.value)}
                    aria-label="Résolution DPI personnalisée"
                    className="pdf-en-imag-70"
                  />
                  <button
                    type="button"
                    className="pdf-en-imag-38"
                    onClick={handleApplyCustomDpi}
                  >
                    Définir
                  </button>
                </div>
              </div>

              {/* Dimensions personnalisées */}
              <div>
                <span className="pdf-en-imag-63">Taille personnalisée (optionnel)</span>
                <div className="pdf-en-imag-71">
                  <input
                    type="number"
                    min={1}
                    placeholder="Largeur (px)"
                    value={customWidth}
                    onChange={(e) => setCustomWidth(e.target.value)}
                    aria-label="Largeur personnalisée en pixels"
                    className="pdf-en-imag-70"
                  />
                  <input
                    type="number"
                    min={1}
                    placeholder="Hauteur (px)"
                    value={customHeight}
                    onChange={(e) => setCustomHeight(e.target.value)}
                    aria-label="Hauteur personnalisée en pixels"
                    className="pdf-en-imag-70"
                  />
                </div>
                <p className="pdf-en-imag-72">
                  Laissez vide pour utiliser la mise à l'échelle DPI. Si renseigné, l'image respectera la taille exacte en pixels.
                </p>
              </div>

              {/* Bouton de conversion */}
              <div>
                <button
                  type="button"
                  disabled={isConverting}
                  className="pdf-en-imag-73"
                  onClick={startConversion}
                >
                  {isConverting ? "Conversion en cours..." : "Convertir en Images"}
                </button>

                {convProgress.visible && (
                  <div style={{ marginTop: "0.85rem" }}>
                    <div className="pdf-en-imag-16">
                      <span>{convProgress.text}</span>
                      <span className="pdf-en-imag-17">{convProgress.pct}%</span>
                    </div>
                    <div className="pdf-en-imag-18">
                      <div
                        className="pdf-en-imag-19"
                        style={{ width: `${convProgress.pct}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Informations sur le fichier */}
              <div className="pdf-en-imag-74">
                <div>
                  Entrée : <strong>{formatBytes(activeFile.size)} ({activeFile.numPages} pages)</strong>
                </div>
                <div>
                  Sortie : <strong>{outputTotalSize}</strong>
                </div>
              </div>
            </aside>
          </div>
        )}

        {/* Contenu Éducatif & SEO Optimisé */}
        <article className="pdf-en-imag-78">
          <p className="pdf-en-imag-80">
            Notre plateforme en ligne vous permet de <strong>convertir un pdf en image</strong> en quelques fractions de seconde, directement depuis votre navigateur et sans aucune inscription. Que vous souhaitiez <strong>convertir un pdf en jpg</strong> pour illustrer une présentation, transformer un document <strong>pdf en png</strong> haute netteté ou préparer un fichier <strong>pdf en jpeg</strong> léger pour le web, cet outil gratuit garantit un rendu fidèle à l'original. Grâce à un traitement local ultra-rapide, chaque opération de <strong>conversion pdf en jpg</strong> préserve vos polices, vos graphiques et vos marges tout en protégeant la confidentialité de vos documents.
          </p>
          <p className="pdf-en-imag-80">
            Contrairement aux logiciels lourds qui ralentissent votre ordinateur, notre service de mise en <strong>pdf en image</strong> fonctionne aussi bien sur Windows, macOS et Linux que sur smartphone Android ou iPhone. Vous pouvez importer plusieurs documents simultanément, visualiser l'ensemble des miniatures, sélectionner une plage précise de pages et exporter vos résultats individuellement ou dans une archive ZIP complète.
          </p>

          <h2 className="pdf-en-imag-79">
            Comment utiliser notre outil pour convertir un PDF en JPG ou PNG
          </h2>
          <p className="pdf-en-imag-80">
            Pour <strong>convertir pdf en jpg</strong> ou exporter vos pages vers un autre format graphique, commencez par glisser-déposer votre fichier dans la zone prévue en haut de la page. Dès le chargement terminé, l'interface affiche un aperçu clair de chaque feuille. Vous pouvez alors cocher uniquement les pages qui vous intéressent, utiliser le sélecteur de plage ou faire pivoter une page à 90 degrés avant de lancer la procédure pour <strong>convertir pdf image</strong>.
          </p>
          <p className="pdf-en-imag-80">
            Dans le panneau latéral des paramètres, choisissez votre format de destination parmi JPG, PNG, WebP et TIFF. Si votre priorité est d'obtenir un visuel universel et léger, optez pour <strong>pdf vers jpg</strong> avec une qualité de 90 %. Si vous traitez des schémas techniques, des logos ou du texte fin nécessitant une compression sans perte, privilégiez la <strong>conversion pdf en png</strong> à 300 DPI. Un simple clic sur le bouton de lancement génère instantanément vos visuels prêts à télécharger.
          </p>

          <h2 className="pdf-en-imag-79">
            Fonctionnalités avancées : DPI, taille personnalisée et multi-formats
          </h2>
          <p className="pdf-en-imag-80">
            Notre convertisseur ne se limite pas à une simple extraction basique : il offre un contrôle complet sur la résolution de sortie. Vous pouvez basculer entre 72 DPI pour un affichage écran rapide, 150 DPI pour une lecture confortable sur tablette, ou 300 et 600 DPI lorsque vous effectuez une <strong>conversion pdf en jpeg</strong> destinée à l'impression professionnelle. Les champs de dimensions personnalisées permettent également de fixer une largeur ou une hauteur exacte en pixels.
          </p>
          <p className="pdf-en-imag-80">
            En plus des standards courants pour passer un <strong>pdf en jpg</strong>, l'outil prend en charge la <strong>conversion pdf en tiff</strong>, particulièrement appréciée par les cabinets juridiques, les études notariales et les services d'archivage numérique pour sa fidélité sans altération. Chaque fichier généré affiche immédiatement ses dimensions exactes en pixels et son poids en kilo-octets afin de faciliter votre gestion documentaire.
          </p>

          <h2 className="pdf-en-imag-79">
            Cas d'usage quotidiens : bureautique, réseaux sociaux et archivage
          </h2>
          <p className="pdf-en-imag-80">
            Dans la vie professionnelle et étudiante, il est fréquent de devoir <strong>convertir en pdf en jpg</strong> un rapport, une facture ou un certificat afin de l'insérer dans un diaporama PowerPoint, un document Word ou un formulaire en ligne n'acceptant que les formats photo. Les créateurs de contenu utilisent également la <strong>conversion pdf png</strong> pour transformer des carrousels et des infographies en publications nettes sur LinkedIn, Instagram ou Facebook.
          </p>
          <p className="pdf-en-imag-80">
            De même, lorsqu'il s'agit de <strong>convertir pdf en jpeg</strong> pour l'envoyer par messagerie instantanée sur mobile, le format image s'ouvre instantanément sans obliger le destinataire à télécharger un lecteur PDF externe. Vous gagnez ainsi en fluidité lors de vos échanges quotidiens tout en conservant une présentation visuelle irréprochable.
          </p>

          <h2 className="pdf-en-imag-79">
            Sécurité maximale et confidentialité lors de la conversion de vos fichiers
          </h2>
          <p className="pdf-en-imag-80">
            La protection de vos données sensibles est au cœur de la conception de cet outil. Lorsque vous décidez de <strong>convertir de pdf en jpg</strong> des contrats confidentiels, des relevés bancaires ou des pièces administratives, aucun fichier n'est transféré sur un serveur distant. L'intégralité du décodage PDF et de l'encodage image s'exécute localement dans la mémoire de votre propre navigateur.
          </p>
          <p className="pdf-en-imag-80">
            Cette architecture locale garantit non seulement un temps de chargement et de traitement inférieur à une seconde, mais assure également qu'aucune trace de vos documents ne subsiste en ligne après votre session. Dès que vous actualisez la page ou cliquez sur « Tout effacer », l'ensemble des fichiers temporaires est supprimé de la mémoire vive de votre appareil.
          </p>

          {/* Internal and External Links */}
          <div className="maintenance-1">
            <p>
             Vous pouvez également trouver ces outils et guides utiles :
            </p>

            <p
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(`
                  <a href="/word-to-pdf-transfer-from-conversion-word-to-pdf">Word en PDF </a>
                  <a href="/pdf-to-image"> pdf en image </a>
                `)
              }}
            />
          </div>

        </article>

        {/* Section FAQ Accordéon Accessible */}
        <section className="pdf-en-imag-81" aria-label="Foire aux questions">
          <h2 className="pdf-en-imag-82">
            Questions fréquentes sur la conversion PDF en Image (FAQ)
          </h2>
          <div className="pdf-en-imag-83">
            {frPdfEnImageFaqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              const panelId = `fr-faq-panel-${index}`;
              const btnId = `fr-faq-btn-${index}`;

              return (
                <div key={index} className="pdf-en-imag-84">
                  <h3 className="pdf-en-imag-85">
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="pdf-en-imag-86"
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    >
                      <span>{faq.question}</span>
                      <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className="pdf-en-imag-87"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}