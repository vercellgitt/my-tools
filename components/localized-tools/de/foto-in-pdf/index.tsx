"use client";

import React, { useEffect, useRef, useState } from "react";
import "./style.css";
import { deFotoInPdfFaqs } from "./faq";
import DOMPurify from "isomorphic-dompurify";

interface UploadedImageItem {
  id: string;
  name: string;
  size: number;
  src: string;
  rotation: number;
}

export default function FotoInPdfTool() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [images, setImages] = useState<UploadedImageItem[]>([]);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isConverting, setIsConverting] = useState<boolean>(false);
  const [pdfUrl, setPdfUrl] = useState<string>("");
  const [pdfPageCount, setPdfPageCount] = useState<number>(0);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    return () => {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }
    };
  }, [pdfUrl]);

  const processFiles = (fileList: FileList | File[]) => {
    const files = Array.from(fileList).filter(
      (file) =>
        file.type.startsWith("image/") ||
        /\.(jpg|jpeg|png|webp|gif|bmp|tiff|tif)$/i.test(file.name)
    );

    if (files.length === 0) return;

    if (pdfUrl) {
      URL.revokeObjectURL(pdfUrl);
      setPdfUrl("");
    }
    setCopiedSummary(false);

    files.forEach((file, idx) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result;
        if (typeof result === "string") {
          setImages((prev) => [
            ...prev,
            {
              id: `${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 8)}`,
              name: file.name,
              size: file.size,
              src: result,
              rotation: 0,
            },
          ]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
      e.target.value = "";
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleRemove = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleMoveUp = (index: number) => {
    if (index <= 0) return;
    setImages((prev) => {
      const next = [...prev];
      [next[index - 1], next[index]] = [next[index], next[index - 1]];
      return next;
    });
  };

  const handleMoveDown = (index: number) => {
    setImages((prev) => {
      if (index >= prev.length - 1) return prev;
      const next = [...prev];
      [next[index], next[index + 1]] = [next[index + 1], next[index]];
      return next;
    });
  };

  const handleRotate = (index: number, delta: number) => {
    setImages((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, rotation: (item.rotation + delta + 360) % 360 } : item
      )
    );
  };

  const loadHtmlImage = (src: string): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Bild konnte nicht geladen werden"));
      img.src = src;
    });
  };

  const handleConvertToPdf = async () => {
    if (images.length === 0) return;

    setIsConverting(true);
    setCopiedSummary(false);

    try {
      const { jsPDF } = await import("jspdf");
      let pdfDoc: InstanceType<typeof jsPDF> | null = null;

      for (let i = 0; i < images.length; i++) {
        const current = images[i];
        const imgEl = await loadHtmlImage(current.src);

        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (!ctx) continue;

        const naturalW = imgEl.naturalWidth || imgEl.width;
        const naturalH = imgEl.naturalHeight || imgEl.height;
        const isRotatedSideways = current.rotation % 180 !== 0;

        const pageWidth = isRotatedSideways ? naturalH : naturalW;
        const pageHeight = isRotatedSideways ? naturalW : naturalH;

        canvas.width = pageWidth;
        canvas.height = pageHeight;

        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate((current.rotation * Math.PI) / 180);
        ctx.drawImage(imgEl, -naturalW / 2, -naturalH / 2);
        ctx.restore();

        const dataUrl = canvas.toDataURL("image/jpeg", 0.95);
        const orientation = pageWidth > pageHeight ? "landscape" : "portrait";

        if (i === 0 || !pdfDoc) {
          pdfDoc = new jsPDF({
            orientation,
            unit: "px",
            format: [pageWidth, pageHeight],
          });
        } else {
          pdfDoc.addPage([pageWidth, pageHeight], orientation);
        }

        pdfDoc.addImage(dataUrl, "JPEG", 0, 0, pageWidth, pageHeight);
      }

      if (pdfDoc) {
        const blob = pdfDoc.output("blob");
        if (pdfUrl) {
          URL.revokeObjectURL(pdfUrl);
        }
        const nextUrl = URL.createObjectURL(blob);
        setPdfUrl(nextUrl);
        setPdfPageCount(images.length);
      }
    } catch (error) {
      console.error("PDF conversion error:", error);
    } finally {
      setIsConverting(false);
    }
  };

  const handleDownloadPdf = () => {
    if (!pdfUrl) return;
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "foto-in-pdf-umgewandelt.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyResult = async () => {
    const totalKb = (images.reduce((acc, item) => acc + item.size, 0) / 1024).toFixed(1);
    const summaryText = `PDF-Ergebnis: ${images.length} Bild(er), Gesamtgröße ${totalKb} KB, erstellte Seiten: ${pdfPageCount || images.length}.`;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleReset = () => {
    if (pdfUrl) {
      URL.revokeObjectURL(pdfUrl);
    }
    setImages([]);
    setPdfUrl("");
    setPdfPageCount(0);
    setCopiedSummary(false);
    setIsConverting(false);
  };

  const hasResultButtons = images.length > 0 || Boolean(pdfUrl);
  const totalSizeKb = (images.reduce((sum, item) => sum + item.size, 0) / 1024).toFixed(1);

  return (
    <section className="foto-in-pdf1" aria-label="Werkzeug zum Umwandeln von Bildern in PDF">
      <div className="foto-in-pdf2">
        <div className="foto-in-pdf3">
          <div className="foto-in-pdf4">
            <span className="foto-in-pdf5">
              <span className="foto-in-pdf6" aria-hidden="true">
                <span className="foto-in-pdf7" />
                <span className="foto-in-pdf8" />
                <span className="foto-in-pdf9" />
              </span>
              <span>Deutsches Tool • Lokale Browser-Verarbeitung</span>
            </span>

            {hasResultButtons && (
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={handleCopyResult}
                  className="foto-in-pdf16"
                  aria-label="Ergebnis in die Zwischenablage kopieren"
                >
                  {copiedSummary ? "Ergebnis kopiert" : "Copy Result"}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="foto-in-pdf16"
                  aria-label="Auswahl und Ergebnis zurücksetzen"
                >
                  Reset
                </button>
              </div>
            )}
          </div>

          <div
            className={`foto-in-pdf10 ${isDragging ? "foto-in-pdf11" : ""}`}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
          >
            <div className="foto-in-pdf12">Bilder auswählen und sortieren</div>
            <p className="foto-in-pdf13">
              Unterstützte Formate: JPG, JPEG, PNG, WEBP, GIF, BMP, TIFF
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,.jpg,.jpeg,.png,.webp,.gif,.bmp,.tiff,.tif"
              multiple
              onChange={handleFileChange}
              className="foto-in-pdf14"
              aria-label="Bilddateien für die PDF-Umwandlung auswählen"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="foto-in-pdf15"
            >
              Bilder auswählen
            </button>
          </div>

          {images.length > 0 && !isConverting && (
            <div className="foto-in-pdf18" role="status" aria-live="polite">
              <span>
                Gesamtzahl der Bilder: <strong>{images.length}</strong>
              </span>
              <span>
                Gesamtgröße: <strong>{totalSizeKb} KB</strong>
              </span>
            </div>
          )}

          {images.length > 0 && !isConverting && (
            <div className="foto-in-pdf19">
              {images.map((img, index) => (
                <article key={img.id} className="foto-in-pdf20">
                  <div className="foto-in-pdf21">
                    <img
                      src={img.src}
                      alt={`Vorschau von ${img.name}`}
                      className="foto-in-pdf22"
                      style={{ transform: `rotate(${img.rotation}deg)` }}
                    />
                  </div>

                  <div className="foto-in-pdf23">
                    <p className="foto-in-pdf24">{img.name}</p>
                    <p className="foto-in-pdf25">
                      {(img.size / 1024).toFixed(1)} KB • Drehung: {img.rotation}°
                    </p>
                  </div>

                  <div className="foto-in-pdf26">
                    <button
                      type="button"
                      onClick={() => handleMoveUp(index)}
                      disabled={index === 0}
                      className="foto-in-pdf27"
                      aria-label={`${img.name} nach oben verschieben`}
                    >
                      Nach oben
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveDown(index)}
                      disabled={index === images.length - 1}
                      className="foto-in-pdf27"
                      aria-label={`${img.name} nach unten verschieben`}
                    >
                      Nach unten
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRotate(index, -90)}
                      className="foto-in-pdf27"
                      aria-label={`${img.name} nach links drehen`}
                    >
                      ⟲
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRotate(index, 90)}
                      className="foto-in-pdf27"
                      aria-label={`${img.name} nach rechts drehen`}
                    >
                      ⟳
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemove(index)}
                      className="foto-in-pdf27 foto-in-pdf28"
                      aria-label={`${img.name} entfernen`}
                    >
                      Entfernen
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {images.length > 0 && !isConverting && (
            <div className="foto-in-pdf29">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="foto-in-pdf16"
              >
                Weitere Bilder hinzufügen
              </button>
              <button
                type="button"
                onClick={handleConvertToPdf}
                className="foto-in-pdf17"
              >
                In PDF umwandeln
              </button>
            </div>
          )}

          {isConverting && (
            <div className="foto-in-pdf30" role="status" aria-live="polite">
              <div className="foto-in-pdf31" aria-hidden="true" />
              <h3>PDF wird erstellt...</h3>
              <p>Bitte warten Sie einen Moment, während Ihr Dokument erzeugt wird.</p>
            </div>
          )}

          {pdfUrl && !isConverting && (
            <div className="foto-in-pdf32" role="region" aria-label="Fertiges PDF-Dokument">
              <p className="foto-in-pdf33">PDF erfolgreich erstellt</p>
              <p>Gesamtzahl der PDF-Seiten: {pdfPageCount}</p>
              <button
                type="button"
                onClick={handleDownloadPdf}
                className="foto-in-pdf34"
              >
                PDF herunterladen
              </button>
              {copiedSummary && (
                <div className="foto-in-pdf35">
                  Die Zusammenfassung wurde in die Zwischenablage kopiert.
                </div>
              )}
            </div>
          )}
        </div>

        <article className="foto-in-pdf36">
          <h1 className="foto-in-pdf37">
           Foto in PDF umwandeln JPG Bilder Fotos Umwandlung Bild von auf PDFs ins Umwandler
          </h1>

          <p className="foto-in-pdf38">
            Mit diesem Werkzeug können Sie foto in pdf umwandeln, jpg in pdf umwandeln und bilder in
            pdf umwandeln, ohne eine zusätzliche Software installieren zu müssen. Egal ob Sie fotos in
            pdf umwandeln, ein jpg umwandeln in pdf planen oder eine umwandlung jpg in pdf für
            mehrere Seiten benötigen: Alle Schritte laufen direkt im Browser ab. Zudem finden Sie hier
            klare Informationen rund um bild umwandeln in pdf, das umwandeln von jpg in pdf sowie die
            praktische Nutzung von bild auf pdf im Alltag.
          </p>

          <p className="foto-in-pdf38">
            Wenn Sie ein foto umwandeln in pdf möchten oder bilder in pdfs umwandeln wollen, hilft
            Ihnen die integrierte Vorschau dabei, jede Seite sauber zu ordnen und bei Bedarf zu
            drehen. Auch wenn Sie in Ihrem Arbeitsalltag einmal pdf in jpg umwandeln, pdf ins jpg
            prüfen oder einen pdf in jpg umwandler einsetzen müssen, ist es wichtig, die
            Ausgangsdateien sauber vorbereitet zu haben. Unsere Oberfläche unterstützt zudem das
            umwandeln bild in pdf und arbeitet wie ein zuverlässiger umwandler jpg in pdf.
          </p>

          <h2 className="foto-in-pdf39">
            Foto in PDF umwandeln und Foto umwandeln in PDF für den Alltag
          </h2>
          <p className="foto-in-pdf38">
            Wer ein foto in pdf umwandeln möchte, verfolgt meist ein klares Ziel: Quittungen,
            Ausweiskopien, handgeschriebene Notizen oder Belege sollen als einheitliches Dokument
            gespeichert werden. Durch foto umwandeln in pdf entsteht eine Datei, die auf fast jedem
            Gerät gleich dargestellt wird.
          </p>
          <p className="foto-in-pdf38">
            Sie können mehrere Aufnahmen laden, die Reihenfolge anpassen und das Ergebnis direkt als
            PDF herunterladen, ohne Ihre Dateien auf fremde Server zu senden.
          </p>

          <h2 className="foto-in-pdf39">
            JPG in PDF umwandeln, JPG umwandeln in PDF und Umwandeln von JPG in PDF
          </h2>
          <p className="foto-in-pdf38">
            Das JPG-Format ist ideal für Fotos, doch für formelle Dokumente oder gesammelte Anlagen
            ist PDF oft praktischer. Wenn Sie jpg in pdf umwandeln oder jpg umwandeln in pdf
            ausführen, bleibt die visuelle Abfolge Ihrer Seiten stabil.
          </p>
          <p className="foto-in-pdf38">
            Beim umwandeln von jpg in pdf lassen sich querformatige und hochformatige Bilder
            kombinieren, da jede Seite anhand ihrer Maße ausgerichtet wird.
          </p>

          <h2 className="foto-in-pdf39">
            Bilder in PDF umwandeln und Bilder in PDFs umwandeln leicht gemacht
          </h2>
          <p className="foto-in-pdf38">
            Beim bilder in pdf umwandeln sparen Sie Zeit, wenn Sie mehrere Einzeldateien in einer
            einzigen Datei bündeln möchten. Falls Sie bilder in pdfs umwandeln möchten, können Sie
            nacheinander verschiedene Bildersätze verarbeiten und jeweils ein eigenes PDF speichern.
          </p>
          <p className="foto-in-pdf38">
            Mit den Buttons Nach oben, Nach unten und Entfernen behalten Sie jederzeit die volle
            Kontrolle über den Inhalt.
          </p>

          <h2 className="foto-in-pdf39">
            Fotos in PDF umwandeln: Ordnung und Drehung vor dem Export
          </h2>
          <p className="foto-in-pdf38">
            Wenn Sie fotos in pdf umwandeln, kommt es häufig vor, dass einzelne Aufnahmen auf dem
            Kopf stehen oder seitlich gekippt sind. Mit den Drehbuttons korrigieren Sie den Winkel
            direkt vor dem Erstellen des Dokuments.
          </p>
          <p className="foto-in-pdf38">
            So vermeiden Sie mühsames Nachbearbeiten und erhalten ein ordentlich ausgerichtetes PDF.
          </p>

          <h2 className="foto-in-pdf39">
            Umwandlung JPG in PDF und Umwandler JPG in PDF im Vergleich
          </h2>
          <p className="foto-in-pdf38">
            Eine saubere umwandlung jpg in pdf sorgt dafür, dass Bilder nicht verzerrt oder
            ungewollt beschnitten werden. Ein guter umwandler jpg in pdf arbeitet schnell,
            übersichtlich und ohne unnötige Ablenkungen.
          </p>
          <p className="foto-in-pdf38">
            Durch die lokale Verarbeitung im Browser bleiben Ihre Dateien auf Ihrem eigenen Gerät.
          </p>

          <h2 className="foto-in-pdf39">
            Bild umwandeln in PDF, Bild auf PDF und Umwandeln Bild in PDF
          </h2>
          <p className="foto-in-pdf38">
            Ob Sie bild umwandeln in pdf, bild auf pdf oder umwandeln bild in pdf suchen: Die
            Grundidee ist immer dieselbe. Ein Bild soll in ein Dokument überführt werden, das sich
            einfach archivieren und teilen lässt.
          </p>
          <p className="foto-in-pdf38">
            Nach der Umwandlung stehen Ihnen Copy Result und Reset zur Verfügung, um das Ergebnis zu
            notieren oder neu zu starten.
          </p>

          <h2 className="foto-in-pdf39">
            PDF in JPG umwandeln, PDF ins JPG und PDF in JPG Umwandler im Arbeitsalltag
          </h2>
          <p className="foto-in-pdf38">
            In vielen Projekten begegnen Ihnen sowohl das Erstellen von PDFs aus Bildern als auch
            Anforderungen wie pdf in jpg umwandeln oder pdf ins jpg. Ein passender pdf in jpg
            umwandler hilft, wenn aus einem PDF wieder einzelne Bildseiten benötigt werden.
          </p>
          <p className="foto-in-pdf38">
            Mit diesem Tool decken Sie den Hinweg von der Bilddatei zum PDF zuverlässig und direkt ab.
          </p>
        </article>

        {/* Internal and External Links */}
<div className="maintenance-1">
  <p>
   Möglicherweise finden Sie auch diese nützlichen Tools und Anleitungen:
  </p>

  <p
    dangerouslySetInnerHTML={{
      __html: DOMPurify.sanitize(`
        <a href="/word-to-pdf-transfer-from-conversion-word-to-pdf
">
Word zu PDF
</a>
        <a href="/pdf-to-image"> PDF zu Bild</a>
      `)
    }}
  />
</div>

        <section className="foto-in-pdf40" aria-label="Häufig gestellte Fragen zu Foto in PDF">
          <h2 className="foto-in-pdf39">Häufig gestellte Fragen (FAQ)</h2>

          {deFotoInPdfFaqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div key={faq.question} className="foto-in-pdf41">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="foto-in-pdf42"
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && (
                  <div className="foto-in-pdf43">
                    <p style={{ margin: 0 }}>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </div>
    </section>
  );
}