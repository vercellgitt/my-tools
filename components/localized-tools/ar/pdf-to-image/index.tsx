"use client";

import React, { useState, useRef, useCallback } from "react";
import DOMPurify from "isomorphic-dompurify";
import { arPdfToImageFaqs } from "./faq";
import "./style.css";

interface PageState {
  pageNum: number;
  rotation: number;
  selected: boolean;
  thumbUrl: string | null;
}

interface UploadedPdfEntry {
  id: string;
  file: File;
  name: string;
  size: number;
  pdfDoc: any;
  numPages: number;
  pageStates: PageState[];
}

interface ConvertedImageItem {
  blob: Blob;
  dataUrl: string;
  name: string;
  pageNum: number;
  size: number;
  width: number;
  height: number;
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 بايت";
  const k = 1024;
  const sizes = ["بايت", "كيلوبايت", "ميجابايت", "جيجابايت"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export default function ArabicPdfToImageConverter() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedPdfEntry[]>([]);
  const [activeFileId, setActiveFileId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Upload Progress
  const [uploadProgress, setUploadProgress] = useState<{
    visible: boolean;
    pct: number;
    text: string;
  }>({ visible: false, pct: 0, text: "" });

  // Range Inputs
  const [rangeStart, setRangeStart] = useState<number>(1);
  const [rangeEnd, setRangeEnd] = useState<number>(1);

  // Settings
  const [format, setFormat] = useState<"image/jpeg" | "image/png" | "image/webp">("image/jpeg");
  const [quality, setQuality] = useState<number>(90);
  const [currentDpi, setCurrentDpi] = useState<number>(150);
  const [customDpiInput, setCustomDpiInput] = useState<string>("");
  const [customWidth, setCustomWidth] = useState<string>("");
  const [customHeight, setCustomHeight] = useState<string>("");

  // Conversion State
  const [isConverting, setIsConverting] = useState<boolean>(false);
  const [convProgress, setConvProgress] = useState<{ pct: number; text: string }>({
    pct: 0,
    text: "",
  });
  const [convertedImages, setConvertedImages] = useState<ConvertedImageItem[]>([]);
  const [totalOutputSize, setTotalOutputSize] = useState<number>(0);

  // Toast State
  const [toast, setToast] = useState<{ visible: boolean; title: string; msg: string }>({
    visible: false,
    title: "",
    msg: "",
  });
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const pdfjsLibRef = useRef<any>(null);

  const showToast = useCallback((title: string, msg: string, duration = 3000) => {
    setToast({ visible: true, title, msg });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, duration);
  }, []);

  const getPdfJs = async () => {
    if (!pdfjsLibRef.current) {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
      pdfjsLibRef.current = pdfjs;
    }
    return pdfjsLibRef.current;
  };

  const activeFile = uploadedFiles.find((f) => f.id === activeFileId) || null;

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const pdfFiles = Array.from(fileList).filter(
      (f) => f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf")
    );

    if (pdfFiles.length === 0) {
      showToast("ملف غير صالح", "يرجى اختيار ملفات PDF صالحة فقط.");
      return;
    }

    const pdfjsLib = await getPdfJs();
    const newEntries: UploadedPdfEntry[] = [];

    for (let fi = 0; fi < pdfFiles.length; fi++) {
      const file = pdfFiles[fi];
      const id = generateId();
      const label = pdfFiles.length > 1 ? ` (${fi + 1}/${pdfFiles.length})` : "";

      setUploadProgress({
        visible: true,
        pct: 10,
        text: `جاري قراءة الملف ${file.name}${label}...`,
      });

      try {
        const arrayBuffer = await file.arrayBuffer();
        setUploadProgress({
          visible: true,
          pct: 45,
          text: `جاري تحليل صفحات PDF${label}...`,
        });

        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        const pageStates: PageState[] = [];
        const scale = 0.22;

        for (let i = 1; i <= pdf.numPages; i++) {
          let thumbUrl: string | null = null;
          try {
            const page = await pdf.getPage(i);
            const viewport = page.getViewport({ scale, rotation: 0 });
            const canvas = document.createElement("canvas");
            canvas.width = viewport.width;
            canvas.height = viewport.height;
            const ctx = canvas.getContext("2d");
            if (ctx) {
              await page.render({ canvasContext: ctx, viewport }).promise;
              thumbUrl = canvas.toDataURL("image/jpeg", 0.55);
            }
            canvas.width = 0;
            canvas.height = 0;
          } catch {
            // Ignore thumbnail error
          }

          pageStates.push({
            pageNum: i,
            rotation: 0,
            selected: true,
            thumbUrl,
          });

          const thumbPct = 50 + Math.round((i / pdf.numPages) * 48);
          setUploadProgress({
            visible: true,
            pct: thumbPct,
            text: `تجهيز المعاينة (${i}/${pdf.numPages})${label}...`,
          });
        }

        newEntries.push({
          id,
          file,
          name: file.name.replace(/\.pdf$/i, ""),
          size: file.size,
          pdfDoc: pdf,
          numPages: pdf.numPages,
          pageStates,
        });
      } catch {
        showToast("خطأ في التحميل", `تعذر فتح الملف ${file.name}`);
      }
    }

    setUploadProgress({ visible: true, pct: 100, text: "اكتمل الرفع بنجاح" });
    setTimeout(() => {
      setUploadProgress({ visible: false, pct: 0, text: "" });
    }, 500);

    if (newEntries.length > 0) {
      setUploadedFiles((prev) => {
        const updated = [...prev, ...newEntries];
        if (!activeFileId) {
          const first = newEntries[0];
          setActiveFileId(first.id);
          setRangeStart(1);
          setRangeEnd(first.numPages);
          setConvertedImages([]);
        }
        return updated;
      });
    }
  };

  const selectActiveFile = (id: string) => {
    setActiveFileId(id);
    const target = uploadedFiles.find((f) => f.id === id);
    if (target) {
      setRangeStart(1);
      setRangeEnd(target.numPages);
      setConvertedImages([]);
      setTotalOutputSize(0);
    }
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
      }
      return remaining;
    });
  };

  const clearAllFiles = () => {
    setUploadedFiles([]);
    setActiveFileId(null);
    setConvertedImages([]);
    setTotalOutputSize(0);
  };

  const updateActivePageStates = (updater: (states: PageState[]) => PageState[]) => {
    if (!activeFileId) return;
    setUploadedFiles((prev) =>
      prev.map((entry) =>
        entry.id === activeFileId
          ? { ...entry, pageStates: updater(entry.pageStates) }
          : entry
      )
    );
  };

  const togglePageSelect = (idx: number) => {
    updateActivePageStates((states) =>
      states.map((s, i) => (i === idx ? { ...s, selected: !s.selected } : s))
    );
  };

  const selectAllPages = () => {
    updateActivePageStates((states) => states.map((s) => ({ ...s, selected: true })));
  };

  const deselectAllPages = () => {
    updateActivePageStates((states) => states.map((s) => ({ ...s, selected: false })));
  };

  const applyPageRange = () => {
    if (!activeFile) return;
    const start = Math.max(1, Math.min(rangeStart || 1, activeFile.numPages));
    const end = Math.max(start, Math.min(rangeEnd || activeFile.numPages, activeFile.numPages));
    setRangeStart(start);
    setRangeEnd(end);
    updateActivePageStates((states) =>
      states.map((s) => ({
        ...s,
        selected: s.pageNum >= start && s.pageNum <= end,
      }))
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
      // Fallback rotation CSS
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

  const applyCustomDpi = () => {
    const val = parseInt(customDpiInput, 10);
    if (val >= 36 && val <= 1200) {
      setCurrentDpi(val);
      showToast("تم ضبط الدقة", `تم تحديد الدقة المخصصة على ${val} DPI`);
    } else {
      showToast("قيمة غير صالحة", "يرجى إدخال قيمة بين 36 و 1200 DPI");
    }
  };

  const startConversion = async () => {
    if (!activeFile || !activeFile.pdfDoc) return;

    const selectedStates = activeFile.pageStates.filter((s) => s.selected);
    if (selectedStates.length === 0) {
      showToast("لم يتم تحديد صفحات", "يرجى تحديد صفحة واحدة على الأقل للتحويل.");
      return;
    }

    const q = quality / 100;
    const bgColor = "#ffffff";
    const cW = parseInt(customWidth, 10) || 0;
    const cH = parseInt(customHeight, 10) || 0;
    const scale = currentDpi / 72;
    const ext = format === "image/jpeg" ? "jpg" : format === "image/png" ? "png" : "webp";

    setIsConverting(true);
    setConvProgress({ pct: 0, text: "جاري بدء عملية التحويل..." });
    setConvertedImages([]);

    const results: ConvertedImageItem[] = [];
    let accumulatedBytes = 0;

    for (let i = 0; i < selectedStates.length; i++) {
      const state = selectedStates[i];
      const pct = Math.round((i / selectedStates.length) * 100);
      setConvProgress({
        pct,
        text: `جاري تحويل الصفحة ${state.pageNum} (${i + 1} من ${selectedStates.length})...`,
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
          rotation: state.rotation,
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
              background: bgColor,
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
                background: bgColor,
              }).promise;
              ctx.drawImage(tmp, 0, 0, srcW, srcH, 0, 0, outW, outH);
            }
            tmp.width = 0;
            tmp.height = 0;
          }

          const qualityArg = format === "image/png" ? undefined : q;
          const dataUrl = canvas.toDataURL(format, qualityArg);
          const blob = await new Promise<Blob>((resolve) =>
            canvas.toBlob((b) => resolve(b || new Blob()), format, qualityArg)
          );

          const pageLabel = String(state.pageNum).padStart(
            String(activeFile.numPages).length,
            "0"
          );
          const fileName = `page-${pageLabel}.${ext}`;

          results.push({
            blob,
            dataUrl,
            name: fileName,
            pageNum: state.pageNum,
            size: blob.size,
            width: outW,
            height: outH,
          });
          accumulatedBytes += blob.size;
        }

        canvas.width = 0;
        canvas.height = 0;
        if (page.cleanup) page.cleanup();
      } catch {
        // Continue remaining pages
      }
    }

    setConvProgress({ pct: 100, text: `اكتمل التحويل! تم تجهيز ${results.length} صورة.` });
    setConvertedImages(results);
    setTotalOutputSize(accumulatedBytes);

    setTimeout(() => {
      setIsConverting(false);
      showToast("اكتمل التحويل بنجاح", `تم تجهيز ${results.length} صورة عالية الجودة للتنزيل.`);
    }, 450);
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
  };

  const downloadSingleImage = (img: ConvertedImageItem) => {
    triggerDownload(img.blob, img.name);
    showToast("بدأ التنزيل", `تم حفظ الصورة ${img.name} بنجاح.`);
  };

  const downloadAllZip = async () => {
    if (convertedImages.length === 0) return;
    const JSZip = (await import("jszip")).default;
    const zip = new JSZip();
    convertedImages.forEach((img) => {
      zip.file(img.name, img.blob);
    });
    const content = await zip.generateAsync({
      type: "blob",
      compression: "DEFLATE",
      compressionOptions: { level: 6 },
    });
    const zipName = `${activeFile ? activeFile.name : "converted"}-images.zip`;
    triggerDownload(content, zipName);
    showToast("تم تنزيل الملف المضغوط", `تم حفظ ${zipName} بنجاح.`);
  };

  const selectedPagesCount = activeFile
    ? activeFile.pageStates.filter((s) => s.selected).length
    : 0;

  return (
    <div className="ar-pdf-to-image-1" dir="rtl" lang="ar">
      {/* Toast Notification */}
      {toast.visible && (
        <div className="ar-pdf-to-image-83" role="status" aria-live="polite">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5" aria-hidden="true">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <div>
            <p className="ar-pdf-to-image-84">{toast.title}</p>
            <p className="ar-pdf-to-image-85">{toast.msg}</p>
          </div>
        </div>
      )}

      {/* Fullscreen Progress Overlay */}
      {isConverting && (
        <div className="ar-pdf-to-image-79" role="dialog" aria-modal="true" aria-label="تقدم التحويل">
          <div className="ar-pdf-to-image-80">
            <div className="ar-pdf-to-image-81">{convProgress.pct}%</div>
            <div className="ar-pdf-to-image-82">{convProgress.text}</div>
            <div className="ar-pdf-to-image-17">
              <div
                className="ar-pdf-to-image-18"
                style={{ width: `${convProgress.pct}%` }}
              />
            </div>
          </div>
        </div>
      )}

      <div className="ar-pdf-to-image-2">
        {/* Main H1 Header */}
        <header className="ar-pdf-to-image-3">
          <h1 className="ar-pdf-to-image-4">
            تحويل من بي دي اف الى الصور أونلاين مجانًا وبجودة عالية
          </h1>
          <p className="ar-pdf-to-image-5">
            أداة فورية وآمنة لـ تحويل pdf الى الصورة بصيغ JPG و PNG و WEBP مباشرة داخل متصفحك
          </p>
        </header>

        {/* Upload Zone */}
        <section aria-label="رفع ملفات PDF">
          <div
            className={`ar-pdf-to-image-6 ${isDragging ? "ar-pdf-to-image-7" : ""}`}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              handleFiles(e.dataTransfer.files);
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf"
              multiple
              aria-label="اختر ملفات PDF للتحويل"
              className="ar-pdf-to-image-8"
              onChange={(e) => {
                handleFiles(e.target.files);
                e.target.value = "";
              }}
            />
            <div className="ar-pdf-to-image-9">
              <div className="ar-pdf-to-image-10" aria-hidden="true">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              </div>
              <h2 className="ar-pdf-to-image-11">اسحب ملفات PDF وأفلتها هنا</h2>
              <p className="ar-pdf-to-image-12">
                أو انقر لاختيار الملفات من جهازك • يدعم رفع عدة ملفات في وقت واحد
              </p>
              <span className="ar-pdf-to-image-13">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                </svg>
                استعراض الملفات
              </span>
            </div>
          </div>
        </section>

        {/* Upload Progress Bar */}
        {uploadProgress.visible && (
          <div className="ar-pdf-to-image-14" role="status" aria-live="polite">
            <div className="ar-pdf-to-image-15">
              <span>{uploadProgress.text}</span>
              <span className="ar-pdf-to-image-16">{uploadProgress.pct}%</span>
            </div>
            <div className="ar-pdf-to-image-17">
              <div
                className="ar-pdf-to-image-18"
                style={{ width: `${uploadProgress.pct}%` }}
              />
            </div>
          </div>
        )}

        {/* Uploaded Files List */}
        {uploadedFiles.length > 0 && (
          <section className="ar-pdf-to-image-19" aria-label="قائمة الملفات المرفوعة">
            <div className="ar-pdf-to-image-20">
              <h2 className="ar-pdf-to-image-21">الملفات المرفوعة ({uploadedFiles.length})</h2>
              <button type="button" onClick={clearAllFiles} className="ar-pdf-to-image-22">
                مسح الكل
              </button>
            </div>
            <div className="ar-pdf-to-image-23">
              {uploadedFiles.map((f) => (
                <div
                  key={f.id}
                  onClick={() => selectActiveFile(f.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") selectActiveFile(f.id);
                  }}
                  className={`ar-pdf-to-image-24 ${f.id === activeFileId ? "ar-pdf-to-image-25" : ""}`}
                >
                  <div className="ar-pdf-to-image-26" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                    </svg>
                  </div>
                  <div className="ar-pdf-to-image-27">
                    <div className="ar-pdf-to-image-28">{f.file.name}</div>
                    <div className="ar-pdf-to-image-29">
                      {formatBytes(f.size)} • {f.numPages} صفحة
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label={`حذف الملف ${f.file.name}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFile(f.id);
                    }}
                    className="ar-pdf-to-image-30"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Active Workspace */}
        {activeFile && (
          <div className="ar-pdf-to-image-31">
            {/* Left/Right Main Column: Pages Preview & Converted Results */}
            <div className="ar-pdf-to-image-32">
              <section className="ar-pdf-to-image-33" aria-label="معاينة الصفحات وتحديدها">
                <div className="ar-pdf-to-image-34">
                  <h2 className="ar-pdf-to-image-35">معاينة الصفحات وتحديدها</h2>
                  <div className="ar-pdf-to-image-36">
                    <button type="button" onClick={selectAllPages} className="ar-pdf-to-image-37">
                      تحديد الكل
                    </button>
                    <button type="button" onClick={deselectAllPages} className="ar-pdf-to-image-37">
                      إلغاء التحديد
                    </button>
                    <div className="ar-pdf-to-image-38">
                      <label htmlFor="ar-range-start" className="ar-pdf-to-image-39">
                        من:
                      </label>
                      <input
                        id="ar-range-start"
                        type="number"
                        min={1}
                        max={activeFile.numPages}
                        value={rangeStart}
                        onChange={(e) => setRangeStart(parseInt(e.target.value, 10) || 1)}
                        className="ar-pdf-to-image-40"
                      />
                      <label htmlFor="ar-range-end" className="ar-pdf-to-image-39">
                        إلى:
                      </label>
                      <input
                        id="ar-range-end"
                        type="number"
                        min={1}
                        max={activeFile.numPages}
                        value={rangeEnd}
                        onChange={(e) => setRangeEnd(parseInt(e.target.value, 10) || 1)}
                        className="ar-pdf-to-image-40"
                      />
                      <button type="button" onClick={applyPageRange} className="ar-pdf-to-image-41">
                        تطبيق
                      </button>
                    </div>
                  </div>
                </div>

                <div className="ar-pdf-to-image-42">
                  {activeFile.pageStates.map((state, idx) => (
                    <div
                      key={`${state.pageNum}-${idx}`}
                      className={`ar-pdf-to-image-43 ${state.selected ? "ar-pdf-to-image-44" : ""}`}
                    >
                      <div className="ar-pdf-to-image-45">
                        {state.thumbUrl ? (
                          <img
                            src={state.thumbUrl}
                            alt={`معاينة صفحة ${state.pageNum}`}
                            className="ar-pdf-to-image-46"
                          />
                        ) : (
                          <span>...</span>
                        )}
                        <input
                          type="checkbox"
                          checked={state.selected}
                          aria-label={`تحديد الصفحة ${state.pageNum}`}
                          onChange={() => togglePageSelect(idx)}
                          className="ar-pdf-to-image-47"
                        />
                        <span className="ar-pdf-to-image-48">{state.pageNum}</span>
                      </div>
                      <div className="ar-pdf-to-image-49">
                        <button
                          type="button"
                          onClick={() => rotatePage(idx, -90)}
                          aria-label={`تدوير الصفحة ${state.pageNum} لليسار`}
                          title="تدوير لليسار"
                          className="ar-pdf-to-image-50"
                        >
                          ↺
                        </button>
                        <button
                          type="button"
                          onClick={() => movePage(idx, -1)}
                          disabled={idx === 0}
                          aria-label={`تحريك الصفحة ${state.pageNum} للأمام`}
                          title="تحريك للأمام"
                          className="ar-pdf-to-image-50"
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          onClick={() => movePage(idx, 1)}
                          disabled={idx === activeFile.pageStates.length - 1}
                          aria-label={`تحريك الصفحة ${state.pageNum} للخلف`}
                          title="تحريك للخلف"
                          className="ar-pdf-to-image-50"
                        >
                          ↓
                        </button>
                        <button
                          type="button"
                          onClick={() => rotatePage(idx, 90)}
                          aria-label={`تدوير الصفحة ${state.pageNum} لليمين`}
                          title="تدوير لليمين"
                          className="ar-pdf-to-image-50"
                        >
                          ↻
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="ar-pdf-to-image-51">
                  تم تحديد {selectedPagesCount} من أصل {activeFile.numPages} صفحة
                </p>
              </section>

              {/* Converted Results Section */}
              {convertedImages.length > 0 && (
                <section className="ar-pdf-to-image-33" aria-label="الصور المحولة">
                  <div className="ar-pdf-to-image-34">
                    <h2 className="ar-pdf-to-image-35">
                      الصور المحولة ({convertedImages.length})
                    </h2>
                  </div>

                  <div className="ar-pdf-to-image-69">
                    {convertedImages.map((img, idx) => (
                      <div key={idx} className="ar-pdf-to-image-70">
                        <div className="ar-pdf-to-image-71">
                          <img
                            src={img.dataUrl}
                            alt={`صورة محولة ${img.name}`}
                            className="ar-pdf-to-image-72"
                          />
                        </div>
                        <div className="ar-pdf-to-image-73">
                          <div className="ar-pdf-to-image-74" title={img.name}>
                            {img.name}
                          </div>
                          <div className="ar-pdf-to-image-75">
                            {img.width}×{img.height} • {formatBytes(img.size)}
                          </div>
                          <button
                            type="button"
                            onClick={() => downloadSingleImage(img)}
                            className="ar-pdf-to-image-76"
                          >
                            تنزيل الصورة
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="ar-pdf-to-image-77">
                    <button type="button" onClick={downloadAllZip} className="ar-pdf-to-image-78">
                      تنزيل جميع الصور دفعة واحدة (ZIP)
                    </button>
                  </div>
                </section>
              )}
            </div>

            {/* Settings Sidebar */}
            <aside className="ar-pdf-to-image-52" aria-label="إعدادات التحويل">
              <h2 className="ar-pdf-to-image-53">إعدادات التحويل</h2>

              {/* Output Format */}
              <div>
                <span className="ar-pdf-to-image-54">صيغة الصورة الناتجة</span>
                <div className="ar-pdf-to-image-55" role="radiogroup" aria-label="صيغة الصورة">
                  {(
                    [
                      { label: "JPG", val: "image/jpeg" },
                      { label: "PNG", val: "image/png" },
                      { label: "WEBP", val: "image/webp" },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.val}
                      type="button"
                      role="radio"
                      aria-checked={format === item.val}
                      onClick={() => setFormat(item.val)}
                      className={`ar-pdf-to-image-56 ${
                        format === item.val ? "ar-pdf-to-image-57" : ""
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quality Slider */}
              <div>
                <label htmlFor="ar-quality-slider" className="ar-pdf-to-image-54">
                  جودة الصورة: {quality}%
                </label>
                <input
                  id="ar-quality-slider"
                  type="range"
                  min={10}
                  max={100}
                  value={quality}
                  onChange={(e) => setQuality(parseInt(e.target.value, 10))}
                  className="ar-pdf-to-image-58"
                />
                <div className="ar-pdf-to-image-59">
                  <span>منخفضة</span>
                  <span>متوسطة</span>
                  <span>عالية</span>
                </div>
              </div>

              {/* DPI Resolution */}
              <div>
                <span className="ar-pdf-to-image-54">دقة الوضوح (DPI)</span>
                <div className="ar-pdf-to-image-60">
                  {[72, 150, 300, 600].map((dpiVal) => (
                    <button
                      key={dpiVal}
                      type="button"
                      onClick={() => {
                        setCurrentDpi(dpiVal);
                        setCustomDpiInput("");
                      }}
                      className={`ar-pdf-to-image-61 ${
                        currentDpi === dpiVal && !customDpiInput ? "ar-pdf-to-image-57" : ""
                      }`}
                    >
                      {dpiVal}
                    </button>
                  ))}
                </div>
                <div className="ar-pdf-to-image-62">
                  <input
                    type="number"
                    min={36}
                    max={1200}
                    aria-label="إدخال دقة DPI مخصصة"
                    placeholder="دقة مخصصة (DPI)"
                    value={customDpiInput}
                    onChange={(e) => setCustomDpiInput(e.target.value)}
                    className="ar-pdf-to-image-63"
                  />
                  <button type="button" onClick={applyCustomDpi} className="ar-pdf-to-image-64">
                    تعيين
                  </button>
                </div>
              </div>

              {/* Custom Dimensions */}
              <div>
                <span className="ar-pdf-to-image-54">أبعاد مخصصة بالبكسل (اختياري)</span>
                <div className="ar-pdf-to-image-65">
                  <input
                    type="number"
                    min={1}
                    aria-label="العرض بالبكسل"
                    placeholder="العرض (px)"
                    value={customWidth}
                    onChange={(e) => setCustomWidth(e.target.value)}
                    className="ar-pdf-to-image-63"
                  />
                  <input
                    type="number"
                    min={1}
                    aria-label="الارتفاع بالبكسل"
                    placeholder="الارتفاع (px)"
                    value={customHeight}
                    onChange={(e) => setCustomHeight(e.target.value)}
                    className="ar-pdf-to-image-63"
                  />
                </div>
                <p className="ar-pdf-to-image-66">
                  اترك الحقول فارغة لاستخدام دقة DPI المحددة تلقائيًا.
                </p>
              </div>

              {/* Convert Button */}
              <button
                type="button"
                disabled={isConverting}
                onClick={startConversion}
                className="ar-pdf-to-image-67"
              >
                تحويل إلى صور الآن
              </button>

              {/* File Size Info */}
              <div className="ar-pdf-to-image-68">
                <div>
                  حجم الملف الأصلي:{" "}
                  <strong>
                    {formatBytes(activeFile.size)} ({activeFile.numPages} صفحة)
                  </strong>
                </div>
                <div>
                  حجم الصور الناتجة:{" "}
                  <strong>{totalOutputSize > 0 ? formatBytes(totalOutputSize) : "—"}</strong>
                </div>
              </div>
            </aside>
          </div>
        )}

        {/* Intro Paragraphs Directly Below Tool */}
        <article className="ar-pdf-to-image-86">
          <p className="ar-pdf-to-image-88">
            توفر لك هذه الأداة المجانية أسرع وأدق وسيلة لإتمام عملية{" "}
            <strong>تحويل من بي دي اف الى الصور</strong> و<strong>تحويل pdf الى الصورة</strong>{" "}
            مباشرة عبر المتصفح دون الحاجة إلى تحميل أي برامج ثقيلة أو التسجيل في مواقع مدفوعة. سواء
            كنت ترغب في <strong>تحويل البي دي اف الى الصور</strong> بصيغة JPG خفيفة الحجم أو PNG
            عالية الوضوح أو WEBP الحديثة، فإن محرك المعالجة الفوري يضمن لك الحفاظ الكامل على جودة
            النصوص والجداول والألوان الأصلية بدقة احترافية.
          </p>
          <p className="ar-pdf-to-image-88">
            تتميز المنصة بالعمل الكامل داخل جهازك المحلي لحماية خصوصية مستنداتك السرية والملفات
            الرسمية بنسبة 100%، حيث لا يتم رفع أي ملف إلى خوادم خارجية. يمكنك معاينة جميع صفحات
            المستند قبل التحويل، وتحديد صفحات معينة أو نطاق محدد، وتدوير الصفحات أو إعادة ترتيبها، ثم
            تنزيل الصور بشكل فردي أو تحميلها كلها دفعة واحدة في ملف مضغوط ZIP بضغطة زر واحدة.
          </p>

          {/* Tool Image - Lazy Loaded */}
          <div
            style={{
              width: "100%",
              maxWidth: "1200px",
              margin: "30px auto",
              textAlign: "center",
            }}
          >
            <img
              src="/images/تحويل-من-بي-دي-اف-الى-الصور.webp"
              alt="تحويل من بي دي اف الى الصور وتحويل pdf الى الصورة أونلاين مجانًا"
              width="1200"
              height="675"
              loading="lazy"
              decoding="async"
              style={{
                display: "block",
                width: "100%",
                height: "auto",
                borderRadius: "10px",
              }}
            />
          </div>

          {/* 4 H2 Headings with 2-3 Paragraphs Each */}
          <h2 className="ar-pdf-to-image-87">
            طريقة استخدام أداة تحويل من بي دي اف الى الصور خطوة بخطوة
          </h2>
          <p className="ar-pdf-to-image-88">
            تم تصميم واجهة <strong>تحويل من بي دي اف الى الصور</strong> لتكون سهلة وواضحة للجميع،
            حيث تبدأ العملية بسحب ملف PDF وإفلاته داخل صندوق الرفع العلوي أو النقر لاختيار ملف أو
            عدة ملفات من هاتفك أو جهاز الكمبيوتر. فور اختيار المستند، تظهر لك شبكة معاينة مصغرة
            لكل صفحة تتيح لك التأكد من المحتوى وترتيب الصفحات بدقة قبل بدء التحويل.
          </p>
          <p className="ar-pdf-to-image-88">
            في الخطوة التالية، انتقل إلى لوحة الإعدادات الجانبية لتحديد صيغة الإخراج المناسبة لك بين
            JPG أو PNG أو WEBP، واضبط شريط جودة الصورة ودقة الوضوح DPI حسب الغرض من الاستخدام. بعد
            النقر على زر التحويل، ستظهر لك الصور الجاهزة مع حجم كل صورة وأبعادها بالبكسل، ويمكنك
            حفظ كل صورة على حدة أو تنزيل كافة الصفحات داخل ملف ZIP منظم.
          </p>

          <h2 className="ar-pdf-to-image-87">
            أهم مميزات تحويل pdf الى الصورة عبر متصفحك مباشرة
          </h2>
          <p className="ar-pdf-to-image-88">
            عند الاعتماد على أداتنا لإنجاز <strong>تحويل pdf الى الصورة</strong>، فإنك تحصل على سرعة
            أداء فائقة بفضل المعالجة المحلية التي لا تعتمد على سرعة الرفع إلى الإنترنت. هذا يعني أن
            المستندات الكبيرة التي تضم عشرات الصفحات يتم تحليلها وعرضها وتحويلها في ثوانٍ معدودة دون
            أي تأخير أو انتظار، مع واجهة عربية متجاوبة تعمل بسلاسة تامة على كافة الشاشات.
          </p>
          <p className="ar-pdf-to-image-88">
            بالإضافة إلى السرعة، تمنحك الأداة مرونة كاملة في التحكم بكل صفحة على حدة؛ إذ يمكنك تدوير
            الصفحات المائلة بزاوية 90 درجة، وإعادة ترتيب تسلسل الصفحات، أو اختيار نطاق محدد من
            الصفحات فقط بدلًا من تحويل المستند بالكامل. كما أن الخدمة مجانية بالكامل ولا تضع أي
            علامات مائية على الصور الناتجة.
          </p>

          <h2 className="ar-pdf-to-image-87">
            الفرق بين صيغ JPG و PNG و WEBP عند تحويل البي دي اف الى الصور
          </h2>
          <p className="ar-pdf-to-image-88">
            يساعدك فهم الفروق بين صيغ الصور المتاحة عند <strong>تحويل البي دي اف الى الصور</strong>{" "}
            على اختيار التنسيق الأمثل لاحتياجاتك. تعتبر صيغة JPG الخيار الأكثر شيوعًا بفضل قدرتها
            العالية على ضغط حجم الملف مع الحفاظ على وضوح ممتاز، مما يجعلها مثالية للمشاركة السريعة
            عبر البريد الإلكتروني وتطبيقات المحادثة وتوفير مساحة التخزين على الهواتف الذكية.
          </p>
          <p className="ar-pdf-to-image-88">
            أما صيغة PNG فتعتمد على الضغط غير الفاقد للبيانات، لذا فهي الخيار الأفضل للمستندات التي
            تتضمن رسومًا بيانية دقيقة أو شعارات أو نصوصًا صغيرة تتطلب أعلى درجات النقاء والوضوح عند
            الطباعة. بينما تجمع صيغة WEBP الحديثة بين صغر الحجم وجودة العرض العالية، وتعد الخيار
            الأمثل لنشر صفحات المستندات على المواقع الإلكترونية والمدونات.
          </p>

          <h2 className="ar-pdf-to-image-87">
            حالات الاستخدام الشائعة لتحويل مستندات PDF إلى صور عالية الدقة
          </h2>
          <p className="ar-pdf-to-image-88">
            يحتاج الطلاب والمعلمون يوميًا إلى تحويل الملخصات الدراسية والكتب الإلكترونية والجداول
            التعليمية إلى صور ليسهل تصفحها ومشاركتها في مجموعات الدراسة أو إدراجها داخل العروض
            التقديمية. كما يستفيد المصممون والمسوقون من تحويل البروشورات والكتالوجات إلى صور عالية
            الدقة لنشرها مباشرة على منصات التواصل الاجتماعي دون فقدان جودة التصميم.
          </p>
          <p className="ar-pdf-to-image-88">
            وفي بيئة الأعمال، تسهل هذه الأداة استخراج صفحات محددة من العقود أو الفواتير أو التقارير
            المالية وإرسالها كصور واضحة وسريعة الفتح على جميع الأجهزة دون الحاجة إلى تثبيت قارئ
            مستندات خاص، مع ضمان بقاء جميع البيانات سرية وآمنة داخل جهاز المستخدم وحده.
          </p>

          {/* Internal and External Links */}
          <div className="maintenance-1">
            <p>قد تجد هذه الأدوات والأدلة مفيدة أيضًا:</p>

            <p
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(`
                  <a href="/ar/word-to-pdf">تحويل وورد الى PDF مجانًا أونلاين</a>
                  <a href="/ar/image-to-pdf">تحويل الصور الى PDF بجودة عالية</a>
                `),
              }}
            />
          </div>

          <p className="maintenance-1">
            يمكنك الاطلاع على المزيد من المعايير التقنية للمستندات عبر{" "}
            <a
              href="https://www.adobe.com/acrobat/about-adobe-pdf.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              موقع Adobe الرسمي لتقنية PDF
            </a>
            .
          </p>
        </article>

        {/* Accordion FAQ Section with H3 Questions */}
        <section className="ar-pdf-to-image-89" aria-label="الأسئلة الشائعة">
          <h2 className="ar-pdf-to-image-87">
            الأسئلة الشائعة حول تحويل من بي دي اف الى الصور
          </h2>
          {arPdfToImageFaqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div key={index} className="ar-pdf-to-image-90">
                <h3 className="ar-pdf-to-image-91">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="ar-pdf-to-image-92"
                  >
                    <span>{faq.question}</span>
                    <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && (
                  <div className="ar-pdf-to-image-93">
                    <p style={{ margin: 0 }}>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </div>
    </div>
  );
}