
"use client";

import { useEffect, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { frPdfEnTiffFaqs } from "./faq";
import "./style.css";

export default function PdfEnTiff() {
  const [file, setFile] = useState<File | null>(null);
  const [resolution, setResolution] = useState("150");
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState("");
  const [error, setError] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    return () => {
      if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    };
  }, [downloadUrl]);

  const handleFile = (selected: File | undefined) => {
    setError("");
    setDownloadUrl("");
    setProgress(0);

    if (!selected) return;

    if (
      selected.type !== "application/pdf" &&
      !selected.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Veuillez sélectionner un fichier PDF valide.");
      return;
    }

    if (selected.size === 0) {
      setError("Le fichier sélectionné est vide.");
      return;
    }

    if (selected.size > 100 * 1024 * 1024) {
      setError("La taille maximale autorisée est de 100 Mo.");
      return;
    }

    setFile(selected);
  };

  const convertPdf = async () => {
    if (!file || loading) return;

    setLoading(true);
    setError("");
    setProgress(0);
    setDownloadUrl("");

    let pdf: any = null;

    try {
      const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");

      pdfjs.GlobalWorkerOptions.workerSrc = new URL(
        "pdfjs-dist/legacy/build/pdf.worker.min.mjs",
        import.meta.url
      ).toString();

      const UTIF = await import("utif");
      const JSZip = (await import("jszip")).default;

      const buffer = await file.arrayBuffer();

      pdf = await pdfjs.getDocument({
        data: new Uint8Array(buffer),
      }).promise;

      const zip = new JSZip();
      const totalPages = pdf.numPages;
      const scale = Number(resolution) / 72;

      const baseName = file.name.replace(/\.pdf$/i, "");

      for (let pageNumber = 1; pageNumber <= totalPages; pageNumber++) {
        const page = await pdf.getPage(pageNumber);

        const viewport = page.getViewport({ scale });

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) {
          throw new Error("Canvas indisponible.");
        }

        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);

        await page.render({
          canvas,
          canvasContext: context,
          viewport,
        }).promise;

        const imageData = context.getImageData(
          0,
          0,
          canvas.width,
          canvas.height
        );

        const tiffBuffer = UTIF.encodeImage(
          new Uint8Array(imageData.data),
          canvas.width,
          canvas.height
        );

        zip.file(
          `${baseName}-page-${pageNumber}.tiff`,
          tiffBuffer
        );

        page.cleanup();
        canvas.width = 0;
        canvas.height = 0;

        setProgress(
          Math.round((pageNumber / totalPages) * 85)
        );
      }

      const zipBlob = await zip.generateAsync(
        {
          type: "blob",
          compression: "DEFLATE",
          compressionOptions: { level: 3 },
        },
        (metadata) => {
          setProgress(85 + Math.round(metadata.percent * 0.15));
        }
      );

      const url = URL.createObjectURL(zipBlob);

      setDownloadUrl(url);
      setProgress(100);

    } catch (err) {
      console.error(err);
      setError(
        "Une erreur est survenue. Vérifiez votre fichier PDF et réessayez."
      );
    } finally {
      if (pdf) {
        await pdf.destroy();
      }
      setLoading(false);
    }
  };

  return (
    <main className="pdf-en-tiff-1">

      <section className="pdf-en-tiff-2">

        <header className="pdf-en-tiff-3">
          <span className="pdf-en-tiff-4">
            CONVERTISSEUR PDF
          </span>

          <h1 className="pdf-en-tiff-5">
            Conversion PDF en TIFF gratuite en ligne
          </h1>

          <p className="pdf-en-tiff-6">
            Convertissez facilement vos fichiers PDF en images TIFF.
            Choisissez votre résolution et téléchargez toutes les pages
            dans une archive ZIP.
          </p>
        </header>

        <section
          className="pdf-en-tiff-7"
          aria-label="Convertisseur PDF en TIFF"
        >

          <div className="pdf-en-tiff-8">

            <label
              htmlFor="pdf-en-tiff-file"
              className="pdf-en-tiff-9"
            >
              <span aria-hidden="true">📄</span>
              <strong>Sélectionner un fichier PDF</strong>
              <span>Glissez votre fichier ou cliquez ici</span>
              <small>PDF uniquement · Maximum 100 Mo</small>
            </label>

            <input
              id="pdf-en-tiff-file"
              className="pdf-en-tiff-10"
              type="file"
              accept=".pdf,application/pdf"
              onChange={(e) => handleFile(e.target.files?.[0])}
              aria-describedby="pdf-en-tiff-file-info"
            />

            <p
              id="pdf-en-tiff-file-info"
              className="pdf-en-tiff-11"
              aria-live="polite"
            >
              {file
                ? `Fichier sélectionné : ${file.name}`
                : "Aucun fichier sélectionné"}
            </p>

          </div>

          <div className="pdf-en-tiff-12">

            <label htmlFor="pdf-en-tiff-resolution">
              Résolution des images TIFF
            </label>

            <select
              id="pdf-en-tiff-resolution"
              value={resolution}
              onChange={(e) => setResolution(e.target.value)}
              disabled={loading}
            >
              <option value="100">100 DPI – Basse</option>
              <option value="150">150 DPI – Standard</option>
              <option value="200">200 DPI – Bonne qualité</option>
              <option value="300">300 DPI – Haute qualité</option>
            </select>

          </div>

          <button
            type="button"
            className="pdf-en-tiff-13"
            onClick={convertPdf}
            disabled={!file || loading}
          >
            {loading
              ? "Conversion en cours..."
              : "Convertir en TIFF"}
          </button>

          {loading && (
            <div className="pdf-en-tiff-14">

              <label htmlFor="pdf-en-tiff-progress">
                Progression de la conversion : {progress} %
              </label>

              <progress
                id="pdf-en-tiff-progress"
                value={progress}
                max={100}
              />

            </div>
          )}

          {error && (
            <p className="pdf-en-tiff-15" role="alert">
              {error}
            </p>
          )}

          {downloadUrl && (
            <div className="pdf-en-tiff-16" role="status">

              <strong>
                Votre conversion est terminée !
              </strong>

              <a
                href={downloadUrl}
                download={`${file?.name.replace(/\.pdf$/i, "")}-tiff.zip`}
                className="pdf-en-tiff-17"
              >
                Télécharger les images TIFF (ZIP)
              </a>

            </div>
          )}

          <p className="pdf-en-tiff-18">
            Vos fichiers sont traités localement dans votre navigateur.
          </p>

        </section>

        <div className="pdf-en-tiff-19">

          <p>
            La conversion PDF en TIFF permet de transformer un
            document PDF en images TIFF de haute qualité. Notre
            convertisseur PDF en TIFF gratuit facilite également
            la conversion PDF vers TIFF et l'exportation de chaque
            page sous forme d'image.
          </p>

          <p>
            Que vous souhaitiez convertir un PDF en TIFF pour
            l'impression, l'archivage ou la numérisation, vous
            pouvez choisir la résolution adaptée à vos besoins.
            Le traitement se réalise directement sur votre appareil.
          </p>

          <h2>Comment convertir un PDF en TIFF en ligne ?</h2>

          <p>
            Pour commencer la conversion PDF en TIFF, sélectionnez
            votre document PDF depuis votre téléphone ou votre
            ordinateur. Vérifiez ensuite le nom du fichier et
            choisissez la résolution souhaitée.
          </p>

          <p>
            Cliquez sur Convertir en TIFF. Chaque page sera
            transformée en image TIFF indépendante. Une fois
            le traitement terminé, téléchargez l'archive ZIP
            contenant toutes vos images.
          </p>

          <h2>Les avantages de la conversion PDF en TIFF</h2>

          <p>
            Le format TIFF est utilisé pour conserver des images
            de documents, des illustrations et des pages numérisées.
            Il convient notamment aux besoins d'impression et
            d'archivage numérique.
          </p>

          <p>
            Avec cet outil de conversion PDF en TIFF, vous pouvez
            sélectionner plusieurs niveaux de résolution.
            Vous obtenez ainsi des images adaptées à différents
            usages, sans installer de logiciel de conversion.
          </p>

          <h2>Choisir la résolution d'une image TIFF</h2>

          <p>
            La résolution influence la qualité et les dimensions
            des images produites. Une résolution de 100 ou 150 DPI
            peut convenir à des besoins courants et à un traitement
            plus léger.
          </p>

          <p>
            Pour obtenir davantage de détails, vous pouvez choisir
            200 ou 300 DPI. Une résolution élevée augmente toutefois
            la taille des images et les besoins en mémoire de votre
            appareil.
          </p>

          <h2>Quand utiliser un fichier PDF converti en TIFF ?</h2>

          <p>
            La conversion d'un PDF en TIFF peut être utile pour
            préparer des documents destinés à l'impression,
            conserver des pages numérisées ou intégrer des images
            dans certains processus de traitement documentaire.
          </p>

          <p>
            Chaque page est exportée dans un fichier TIFF distinct.
            Cette organisation permet de retrouver facilement
            les pages d'origine et de les utiliser individuellement
            selon vos besoins.
          </p>

        </div>

        {/* Liens internes et externes */}

        <div className="pdf-en-tiff-20">

          <p>
            Découvrez également ces outils et ressources utiles :
          </p>

          <p
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(`
                <a href="/pdf-to-image">Convertir un PDF en image</a>
                <a href="/word-to-pdf-transfer-from-conversion-word-to-pdf">Convertir Word en PDF</a>
                <a href="https://mozilla.github.io/pdf.js/" target="_blank" rel="noopener noreferrer">Documentation PDF.js</a>
              `),
            }}
          />

        </div>

        <section
          className="pdf-en-tiff-21"
          aria-labelledby="pdf-en-tiff-faq-title"
        >

          <h2 id="pdf-en-tiff-faq-title">
            Questions fréquentes sur la conversion PDF en TIFF
          </h2>

          {frPdfEnTiffFaqs.map((faq, index) => (
            <div className="pdf-en-tiff-22" key={index}>

              <h3>
                <button
                  type="button"
                  className="pdf-en-tiff-23"
                  aria-expanded={openFaq === index}
                  aria-controls={`pdf-en-tiff-answer-${index}`}
                  onClick={() =>
                    setOpenFaq(
                      openFaq === index ? null : index
                    )
                  }
                >
                  {faq.question}
                  <span aria-hidden="true">
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>
              </h3>

              {openFaq === index && (
                <div
                  id={`pdf-en-tiff-answer-${index}`}
                  className="pdf-en-tiff-24"
                >
                  <p>{faq.answer}</p>
                </div>
              )}

            </div>
          ))}

        </section>

      </section>

    </main>
  );
}
