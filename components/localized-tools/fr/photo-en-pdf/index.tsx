"use client";

import React, { useEffect, useRef, useState } from "react";
import "./style.css";
import { frPhotoEnPdfFaqs } from "./faq";
import DOMPurify from "isomorphic-dompurify";

interface UploadedImageItem {
  id: string;
  name: string;
  size: number;
  src: string;
  rotation: number;
}

export default function PhotoEnPdfTool() {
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
    const files = Array.from(fileList).filter((file) =>
      file.type.startsWith("image/") ||
      /\.(jpg|jpeg|png|tiff|tif|bmp|webp|gif)$/i.test(file.name)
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
      img.onerror = () => reject(new Error("Erreur de chargement de l'image"));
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

        const isRotatedSideways = current.rotation % 180 !== 0;
        const pageWidth = isRotatedSideways ? imgEl.naturalHeight || imgEl.height : imgEl.naturalWidth || imgEl.width;
        const pageHeight = isRotatedSideways ? imgEl.naturalWidth || imgEl.width : imgEl.naturalHeight || imgEl.height;

        canvas.width = pageWidth;
        canvas.height = pageHeight;

        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate((current.rotation * Math.PI) / 180);
        ctx.drawImage(
          imgEl,
          -(imgEl.naturalWidth || imgEl.width) / 2,
          -(imgEl.naturalHeight || imgEl.height) / 2
        );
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
      console.error("Conversion error:", error);
    } finally {
      setIsConverting(false);
    }
  };

  const handleDownloadPdf = () => {
    if (!pdfUrl) return;
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "photo-en-pdf-converti.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyResult = async () => {
    const totalKb = (images.reduce((acc, item) => acc + item.size, 0) / 1024).toFixed(1);
    const summaryText = `Résultat de conversion PDF : ${images.length} image(s), poids total ${totalKb} Ko, pages générées : ${pdfPageCount || images.length}.`;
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
    <section className="photo-en-pdf1" aria-label="Outil de conversion d'images en PDF">
      <div className="photo-en-pdf2">
        <div className="photo-en-pdf3">
          <div className="photo-en-pdf4">
            <span className="photo-en-pdf5">
              <span className="photo-en-pdf6" aria-hidden="true">
                <span className="photo-en-pdf7" />
                <span className="photo-en-pdf8" />
                <span className="photo-en-pdf9" />
              </span>
              <span>Outil Français • Traitement Local Sécurisé</span>
            </span>

            {hasResultButtons && (
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={handleCopyResult}
                  className="photo-en-pdf16"
                  aria-label="Copier le résultat de la conversion"
                >
                  {copiedSummary ? "Résultat copié" : "Copy Result"}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="photo-en-pdf16"
                  aria-label="Réinitialiser la liste des images"
                >
                  Reset
                </button>
              </div>
            )}
          </div>

          <div
            className={`photo-en-pdf10 ${isDragging ? "photo-en-pdf11" : ""}`}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
          >
            <h2 className="photo-en-pdf12">Télécharger et organiser vos images</h2>
            <p className="photo-en-pdf13">
              Formats pris en charge : JPG, JPEG, PNG, TIFF, BMP, WEBP, GIF
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,.jpg,.jpeg,.png,.tiff,.tif,.bmp"
              multiple
              onChange={handleFileChange}
              className="photo-en-pdf14"
              aria-label="Sélectionner des fichiers images à convertir en PDF"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="photo-en-pdf15"
            >
              Sélectionner des images
            </button>
          </div>

          {images.length > 0 && !isConverting && (
            <div className="photo-en-pdf18" role="status" aria-live="polite">
              <span>
                Nombre total d&apos;images : <strong>{images.length}</strong>
              </span>
              <span>
                Taille totale : <strong>{totalSizeKb} Ko</strong>
              </span>
            </div>
          )}

          {images.length > 0 && !isConverting && (
            <div className="photo-en-pdf19">
              {images.map((img, index) => (
                <article key={img.id} className="photo-en-pdf20">
                  <div className="photo-en-pdf21">
                    <img
                      src={img.src}
                      alt={`Aperçu de ${img.name}`}
                      className="photo-en-pdf22"
                      style={{ transform: `rotate(${img.rotation}deg)` }}
                    />
                  </div>

                  <div className="photo-en-pdf23">
                    <p className="photo-en-pdf24">{img.name}</p>
                    <p className="photo-en-pdf25">
                      {(img.size / 1024).toFixed(1)} Ko • Rotation : {img.rotation}°
                    </p>
                  </div>

                  <div className="photo-en-pdf26">
                    <button
                      type="button"
                      onClick={() => handleMoveUp(index)}
                      disabled={index === 0}
                      className="photo-en-pdf27"
                      aria-label={`Monter ${img.name}`}
                    >
                      Monter
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveDown(index)}
                      disabled={index === images.length - 1}
                      className="photo-en-pdf27"
                      aria-label={`Descendre ${img.name}`}
                    >
                      Descendre
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRotate(index, -90)}
                      className="photo-en-pdf27"
                      aria-label={`Pivoter ${img.name} vers la gauche`}
                    >
                      ⟲
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRotate(index, 90)}
                      className="photo-en-pdf27"
                      aria-label={`Pivoter ${img.name} vers la droite`}
                    >
                      ⟳
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemove(index)}
                      className="photo-en-pdf27 photo-en-pdf28"
                      aria-label={`Supprimer ${img.name}`}
                    >
                      Supprimer
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {images.length > 0 && !isConverting && (
            <div className="photo-en-pdf29">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="photo-en-pdf16"
              >
                Ajouter d&apos;autres images
              </button>
              <button
                type="button"
                onClick={handleConvertToPdf}
                className="photo-en-pdf17"
              >
                Convertir en PDF
              </button>
            </div>
          )}

          {isConverting && (
            <div className="photo-en-pdf30" role="status" aria-live="polite">
              <div className="photo-en-pdf31" aria-hidden="true" />
              <h3>Génération du PDF en cours...</h3>
              <p>Veuillez patienter pendant la préparation de votre document.</p>
            </div>
          )}

          {pdfUrl && !isConverting && (
            <div className="photo-en-pdf32" role="region" aria-label="Document PDF prêt">
              <p className="photo-en-pdf33">Document PDF généré avec succès</p>
              <p>Nombre total de pages créées : {pdfPageCount}</p>
              <button
                type="button"
                onClick={handleDownloadPdf}
                className="photo-en-pdf34"
              >
                Télécharger le PDF
              </button>
              {copiedSummary && (
                <div className="photo-en-pdf35">
                  Le résumé de la conversion a été copié dans le presse-papiers.
                </div>
              )}
            </div>
          )}
        </div>

        <article className="photo-en-pdf36">
          <h1 className="photo-en-pdf37">
            Photo en PDF : Convertir Image JPG, PNG, TIFF, BMP Gratuit
          </h1>

          <p className="photo-en-pdf38">
            Que vous cherchiez un outil pour photo en pdf, convertir image en pdf ou convertir un jpg
            en pdf, cette solution gratuite vous aide à réunir vos visuels dans un fichier PDF
            propre et lisible. Elle permet aussi de convertir img en pdf, d&apos;effectuer une
            conversion png pdf ou une conversion png en pdf, ainsi qu&apos;une conversion photo pdf ou
            de convertir png pdf en quelques clics. Besoin de convertir en jpg en pdf ou de faire un
            image convertir pdf ? Vous pouvez également gérer tiff en pdf, jpeg en pdf, transformer jpg
            en pdf et transformer jpeg en pdf avec une mise en page fiable.
          </p>

          <p className="photo-en-pdf38">
            Notre workflow prend en charge jpg en pdf, la conversion jpg en pdf et permet de
            convertir en pdf gratuitement sans installer de programme. Vous pouvez facilement convertir
            des photos en pdf, convertir un png en pdf ou utiliser un convertisseur jpeg en pdf pour
            vos documents quotidiens. Qu&apos;il s&apos;agisse de transformation jpg en pdf, de
            convertir de jpg en pdf ou d&apos;un fichier bmp pdf ou bitmap pdf, la conversion bmp pdf
            et la conversion tiff en pdf restent simples et rapides.
          </p>

          <p className="photo-en-pdf38">
            Enfin, vous pouvez convertir des jpeg en pdf, convertir du jpeg en pdf ou convertir jpg
            vers pdf en ajustant l&apos;ordre des pages avant l&apos;export. L&apos;outil facilite
            également convertir tiff pdf, l&apos;usage d&apos;un convertisseur jpg vers pdf ou la
            conversion jpg vers pdf, tout comme la comparaison entre différents convertisseurs jpeg en
            pdf ou la fonction png convertir pdf.
          </p>

          <h2 className="photo-en-pdf39">
            Pourquoi choisir photo en pdf pour convertir image en pdf et convertir des photos en pdf ?
          </h2>
          <p className="photo-en-pdf38">
            Choisir photo en pdf permet de rassembler des reçus, des captures d&apos;écran et des
            visuels dans un format universel. Lorsqu&apos;on veut convertir image en pdf ou convertir
            des photos en pdf, le format PDF protège la mise en page sur tous les écrans et
            facilite l&apos;impression.
          </p>
          <p className="photo-en-pdf38">
            Chaque image ajoutée peut être triée, pivotée ou supprimée avant la création du fichier
            final. Ainsi, vous évitez les pages inversées et obtenez un document prêt à être envoyé
            par courriel ou archivé dans un dossier administratif.
          </p>

          <h2 className="photo-en-pdf39">
            Comment convertir un jpg en pdf, jpg en pdf et conversion jpg en pdf efficacement
          </h2>
          <p className="photo-en-pdf38">
            Pour convertir un jpg en pdf ou réaliser une conversion jpg en pdf sans perte de
            lisibilité, vérifiez d&apos;abord l&apos;orientation de chaque cliché. Un fichier jpg en
            pdf bien orienté améliore immédiatement le confort de lecture sur ordinateur comme sur
            mobile.
          </p>
          <p className="photo-en-pdf38">
            Vous pouvez importer plusieurs fichiers à la fois, les déplacer vers le haut ou vers le
            bas et générer un PDF multipage cohérent en quelques instants.
          </p>

          <h2 className="photo-en-pdf39">
            Conversion png en pdf, conversion png pdf, convertir un png en pdf et png convertir pdf
          </h2>
          <p className="photo-en-pdf38">
            La conversion png en pdf et la conversion png pdf sont idéales pour transformer des
            captures d&apos;écran, des schémas ou des illustrations en un document facile à
            partager. Que vous souhaitiez convertir un png en pdf ou utiliser png convertir pdf,
            l&apos;outil assemble vos visuels avec précision.
          </p>
          <p className="photo-en-pdf38">
            Regrouper plusieurs images PNG dans un seul PDF évite d&apos;envoyer dix fichiers
            séparés et permet de conserver un ordre logique de lecture.
          </p>

          <h2 className="photo-en-pdf39">
            Conversion tiff en pdf, tiff en pdf et convertir tiff pdf pour les archives et scans
          </h2>
          <p className="photo-en-pdf38">
            Les fichiers TIFF sont fréquents dans la numérisation de documents et les flux
            professionnels. Avec tiff en pdf, la conversion tiff en pdf et convertir tiff pdf, vous
            transformez ces images en un document PDF plus pratique à consulter et à diffuser.
          </p>
          <p className="photo-en-pdf38">
            Cela simplifie le partage avec des collaborateurs ou des administrations qui préfèrent
            recevoir un unique fichier PDF plutôt que des images brutes.
          </p>

          <h2 className="photo-en-pdf39">
            Bmp pdf, bitmap pdf et conversion bmp pdf : simplifiez vos fichiers bitmap
          </h2>
          <p className="photo-en-pdf38">
            Un fichier bmp pdf ou bitmap pdf peut être lourd ou peu pratique à ouvrir sur certains
            appareils. Grâce à la conversion bmp pdf, vous obtenez un PDF propre et facile à
            intégrer dans vos dossiers numériques.
          </p>
          <p className="photo-en-pdf38">
            Vous pouvez combiner des images bitmap avec d&apos;autres formats afin de créer un
            document complet sans changer d&apos;interface.
          </p>

          <h2 className="photo-en-pdf39">
            Convertir des jpeg en pdf, convertir du jpeg en pdf et convertisseurs jpeg en pdf
          </h2>
          <p className="photo-en-pdf38">
            Que vous ayez besoin de convertir des jpeg en pdf ou de convertir du jpeg en pdf pour un
            dossier unique, la préparation en amont fait toute la différence. Les meilleurs
            convertisseurs jpeg en pdf offrent un aperçu clair et un contrôle simple de l&apos;ordre
            des pages.
          </p>
          <p className="photo-en-pdf38">
            Avec un convertisseur jpeg en pdf intégré directement à votre navigateur, vous gardez la
            maîtrise de vos fichiers du début à la fin.
          </p>

          <h2 className="photo-en-pdf39">
            Transformer jpg en pdf, transformation jpg en pdf et convertir de jpg en pdf
          </h2>
          <p className="photo-en-pdf38">
            Certains utilisateurs préfèrent parler de transformer jpg en pdf ou de transformation jpg en
            pdf, tandis que d&apos;autres cherchent comment convertir de jpg en pdf. Dans tous les
            cas, l&apos;objectif est d&apos;obtenir un document stable et prêt à l&apos;impression.
          </p>
          <p className="photo-en-pdf38">
            Vérifiez chaque aperçu avant de lancer la conversion afin d&apos;éviter les doublons ou
            les erreurs d&apos;ordre.
          </p>

          <h2 className="photo-en-pdf39">
            Convertir jpg vers pdf, conversion jpg vers pdf et convertisseur jpg vers pdf
          </h2>
          <p className="photo-en-pdf38">
            Pour convertir jpg vers pdf ou réaliser une conversion jpg vers pdf rapide, sélectionnez
            vos fichiers et ajustez leur orientation en un clic. Un convertisseur jpg vers pdf fiable
            respecte les proportions naturelles de vos images.
          </p>
          <p className="photo-en-pdf38">
            Vous pouvez ensuite télécharger votre PDF et réinitialiser l&apos;outil pour démarrer une
            nouvelle série d&apos;images.
          </p>

          <h2 className="photo-en-pdf39">
            Convertir img en pdf, convertir en jpg en pdf, image convertir pdf et convertir en pdf
            gratuitement
          </h2>
          <p className="photo-en-pdf38">
            Les recherches comme convertir img en pdf, convertir en jpg en pdf ou image convertir pdf
            traduisent un besoin de rapidité et de simplicité. Pouvoir convertir en pdf
            gratuitement depuis un navigateur aide les étudiants, indépendants et particuliers au
            quotidien.
          </p>
          <p className="photo-en-pdf38">
            De même, transformer jpeg en pdf ou effectuer une conversion photo pdf devient une étape
            fluide lorsqu&apos;aucune installation complexe n&apos;est requise.
          </p>
        </article>

        {/* Internal and External Links */}
<div className="maintenance-1">
  <p>
    Vous pouvez également trouver ces outils et guides utiles :
  </p>

  <p
    dangerouslySetInnerHTML={{
      __html: DOMPurify.sanitize(`
        <a href="/word-to-pdf-transfer-from-conversion-word-to-pdf
">Mot en PDF </a>
        <a href="/pdf-to-image"> pdf vers image </a>
      `)
    }}
  />
</div>

        <section className="photo-en-pdf40" aria-label="Questions fréquentes sur photo en pdf">
          <h2 className="photo-en-pdf39">Questions fréquentes (FAQ) — Photo en PDF</h2>

          {frPhotoEnPdfFaqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div key={faq.question} className="photo-en-pdf41">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="photo-en-pdf42"
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && (
                  <div className="photo-en-pdf43">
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