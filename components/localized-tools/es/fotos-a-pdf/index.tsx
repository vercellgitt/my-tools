"use client";

import React, { useState, useRef } from "react";
import DOMPurify from "isomorphic-dompurify";
import { esFotosAPdfFaqs } from "./faq";
import "./style.css";

interface ImageItem {
  id: string;
  name: string;
  size: number;
  src: string;
  rotation: number;
}

export default function FotosAPdfConverter() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [pdfBlobUrl, setPdfBlobUrl] = useState<string>("");
  const [pageCount, setPageCount] = useState<number>(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleTriggerSelect = () => {
    fileInputRef.current?.click();
  };

  const processFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;

    const files = Array.from(fileList);
    setPdfBlobUrl("");
    setIsLoading(false);

    files.forEach((file) => {
      if (!file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result;
        if (typeof result === "string") {
          setImages((prev) => [
            ...prev,
            {
              id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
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

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    processFiles(e.target.files);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    processFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDelete = (index: number) => {
    setImages((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleMoveUp = (index: number) => {
    if (index <= 0) return;
    setImages((prev) => {
      const updated = [...prev];
      [updated[index], updated[index - 1]] = [updated[index - 1], updated[index]];
      return updated;
    });
  };

  const handleMoveDown = (index: number) => {
    if (index >= images.length - 1) return;
    setImages((prev) => {
      const updated = [...prev];
      [updated[index], updated[index + 1]] = [updated[index + 1], updated[index]];
      return updated;
    });
  };

  const handleRotateLeft = (index: number) => {
    setImages((prev) =>
      prev.map((item, idx) =>
        idx === index ? { ...item, rotation: item.rotation - 90 } : item
      )
    );
  };

  const handleRotateRight = (index: number) => {
    setImages((prev) =>
      prev.map((item, idx) =>
        idx === index ? { ...item, rotation: item.rotation + 90 } : item
      )
    );
  };

  const loadImageElement = (src: string): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.src = src;
      img.onload = () => resolve(img);
      img.onerror = (err) => reject(err);
    });
  };

  const handleConvertToPdf = async () => {
    if (images.length === 0) return;

    setIsLoading(true);
    setPdfBlobUrl("");

    try {
      const { jsPDF } = await import("jspdf");
      let pdf: InstanceType<typeof jsPDF> | null = null;

      for (let i = 0; i < images.length; i++) {
        const img = images[i];
        const imgEl = await loadImageElement(img.src);

        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (!ctx) continue;

        let pageWidth = imgEl.width;
        let pageHeight = imgEl.height;

        if (img.rotation % 180 !== 0) {
          canvas.width = imgEl.height;
          canvas.height = imgEl.width;
          pageWidth = imgEl.height;
          pageHeight = imgEl.width;
        } else {
          canvas.width = imgEl.width;
          canvas.height = imgEl.height;
        }

        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate((img.rotation * Math.PI) / 180);
        ctx.drawImage(imgEl, -imgEl.width / 2, -imgEl.height / 2);

        const finalImg = canvas.toDataURL("image/jpeg", 0.95);
        const orientation = pageWidth > pageHeight ? "landscape" : "portrait";

        if (i === 0) {
          pdf = new jsPDF({
            orientation,
            unit: "px",
            format: [pageWidth, pageHeight],
          });
        } else if (pdf) {
          pdf.addPage([pageWidth, pageHeight], orientation);
        }

        if (pdf) {
          pdf.addImage(finalImg, "JPEG", 0, 0, pageWidth, pageHeight);
        }
      }

      if (pdf) {
        const blob = pdf.output("blob");
        if (pdfBlobUrl) {
          URL.revokeObjectURL(pdfBlobUrl);
        }
        const url = URL.createObjectURL(blob);
        setPdfBlobUrl(url);
        setPageCount(images.length);
      }
    } catch (error) {
      console.error("Error al convertir imágenes a PDF:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadPdf = () => {
    if (!pdfBlobUrl) return;
    const a = document.createElement("a");
    a.href = pdfBlobUrl;
    a.download = "fotos-convertidas-a-pdf.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <main className="fotos-a-pdf-1">
      {/* Encabezado Principal y Área de Carga */}
      <section className="fotos-a-pdf-2" aria-labelledby="fotos-a-pdf-main-heading">
        <h1 id="fotos-a-pdf-main-heading" className="fotos-a-pdf-3">
          Convertir Imagen a PDF – Convertidor de Fotos a PDF Online Gratis
        </h1>

        <p className="fotos-a-pdf-4">
          Sube, ordena, gira y transforma tus fotografías en documentos PDF limpios al instante y sin perder calidad.
        </p>

        <div
          className="fotos-a-pdf-5"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          role="region"
          aria-label="Zona de carga de imágenes para convertir a PDF"
        >
          <div className="fotos-a-pdf-6" aria-hidden="true">
            <svg
              width="38"
              height="38"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <path d="M12 18v-6" />
              <path d="M9 15l3-3 3 3" />
            </svg>
          </div>

          <h2 className="fotos-a-pdf-7">Subir imágenes para convertir a PDF</h2>

          <p className="fotos-a-pdf-8">
            Compatible con PNG, JPG, JPEG, WebP, GIF, BMP y TIFF
          </p>

          <input
            ref={fileInputRef}
            type="file"
            id="fotos-a-pdf-input"
            accept="image/*"
            multiple
            onChange={handleFileChange}
            aria-label="Seleccionar archivos de imagen desde tu dispositivo"
            style={{ display: "none" }}
          />

          <button
            type="button"
            className="fotos-a-pdf-9"
            onClick={handleTriggerSelect}
          >
            Seleccionar imágenes
          </button>
        </div>
      </section>

      {/* Contador de Imágenes */}
      {images.length > 0 && !isLoading && !pdfBlobUrl && (
        <div className="fotos-a-pdf-10" role="status" aria-live="polite">
          <span>Número total de imágenes seleccionadas:</span>
          <strong>{images.length}</strong>
        </div>
      )}

      {/* Vista Previa de Tarjetas */}
      {images.length > 0 && !isLoading && !pdfBlobUrl && (
        <section
          className="fotos-a-pdf-11"
          aria-label="Vista previa y organización de páginas"
        >
          {images.map((img, index) => (
            <article key={img.id} className="fotos-a-pdf-12">
              <div className="fotos-a-pdf-13">
                <img
                  src={img.src}
                  alt={`Vista previa de página ${index + 1}: ${img.name}`}
                  style={{ transform: `rotate(${img.rotation}deg)` }}
                />
              </div>

              <div className="fotos-a-pdf-14">
                <div className="fotos-a-pdf-15">{img.name}</div>
                <div className="fotos-a-pdf-16-meta">
                  Página {index + 1} · {(img.size / 1024).toFixed(2)} KB
                </div>
              </div>

              <div className="fotos-a-pdf-17" role="group" aria-label={`Acciones para ${img.name}`}>
                <button
                  type="button"
                  className="fotos-a-pdf-16 fotos-a-pdf-btn-del"
                  onClick={() => handleDelete(index)}
                  aria-label={`Eliminar imagen ${img.name}`}
                >
                  Eliminar
                </button>

                <button
                  type="button"
                  className="fotos-a-pdf-16 fotos-a-pdf-btn-up"
                  onClick={() => handleMoveUp(index)}
                  disabled={index === 0}
                  aria-label={`Subir imagen ${img.name}`}
                >
                  Subir
                </button>

                <button
                  type="button"
                  className="fotos-a-pdf-16 fotos-a-pdf-btn-down"
                  onClick={() => handleMoveDown(index)}
                  disabled={index === images.length - 1}
                  aria-label={`Bajar imagen ${img.name}`}
                >
                  Bajar
                </button>

                <button
                  type="button"
                  className="fotos-a-pdf-16 fotos-a-pdf-btn-rot"
                  onClick={() => handleRotateLeft(index)}
                  aria-label={`Girar a la izquierda ${img.name}`}
                  title="Girar a la izquierda"
                >
                  ⟲
                </button>

                <button
                  type="button"
                  className="fotos-a-pdf-16 fotos-a-pdf-btn-rot"
                  onClick={() => handleRotateRight(index)}
                  aria-label={`Girar a la derecha ${img.name}`}
                  title="Girar a la derecha"
                >
                  ⟳
                </button>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* Barra de Herramientas de Conversión */}
      {images.length > 0 && !isLoading && !pdfBlobUrl && (
        <div className="fotos-a-pdf-18-bar">
          <button
            type="button"
            className="fotos-a-pdf-18"
            onClick={handleTriggerSelect}
          >
            Agregar más imágenes
          </button>

          <button
            type="button"
            className="fotos-a-pdf-19"
            onClick={handleConvertToPdf}
          >
            Convertir a PDF
          </button>
        </div>
      )}

      {/* Pantalla de Carga */}
      {isLoading && (
        <div className="fotos-a-pdf-20" role="status" aria-live="assertive">
          <div className="fotos-a-pdf-21" aria-hidden="true"></div>
          <h2>Generando documento PDF...</h2>
          <p>Por favor, espera un instante mientras preparamos tus páginas.</p>
        </div>
      )}

      {/* Pantalla de Éxito y Descarga */}
      {pdfBlobUrl && !isLoading && (
        <div className="fotos-a-pdf-22" role="status" aria-live="polite">
          <div className="fotos-a-pdf-23" aria-hidden="true">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <h2>¡Tu PDF se ha creado con éxito!</h2>
          <p>Número total de páginas incluidas: <strong>{pageCount}</strong></p>

          <div className="fotos-a-pdf-18-bar">
            <button
              type="button"
              className="fotos-a-pdf-24"
              onClick={handleDownloadPdf}
            >
              Descargar PDF
            </button>

            <button
              type="button"
              className="fotos-a-pdf-18"
              onClick={() => setPdfBlobUrl("")}
            >
              Volver a editar imágenes
            </button>
          </div>
        </div>
      )}

      {/* Párrafos Introductorios Justo Debajo de la Herramienta */}
      <section className="fotos-a-pdf-25" aria-label="Descripción de la herramienta">
        <p className="fotos-a-pdf-27">
          Nuestra herramienta web para <strong>convertir imagen a pdf</strong> está diseñada para ofrecer una solución inmediata, segura y completamente gratuita para transformar cualquier archivo visual en un documento portátil estandarizado. Ya sea que necesites pasar una sola <strong>imagen a pdf</strong> o agrupar decenas de fotografías en un informe ordenado, nuestra plataforma permite convertir <strong>jpg a pdf</strong> y <strong>png a pdf</strong> directamente desde tu navegador sin subir archivos privados a servidores externos. Si buscas <strong>convertir jpg a pdf</strong> o transformar una <strong>foto a pdf</strong> en segundos, aquí cuentas con controles visuales de ordenamiento y rotación que garantizan un acabado profesional.
        </p>

        <p className="fotos-a-pdf-27">
          A diferencia de los editores pesados que requieren instalaciones complejas, este servicio facilita el cambio <strong>de imagen a pdf</strong> y <strong>de jpg a pdf</strong> con total fidelidad cromática y respeto por la resolución original de cada toma. Puedes combinar múltiples <strong>imagenes a pdf</strong> o guardar una <strong>foto en pdf</strong> lista para enviar por correo electrónico, plataformas educativas o portales administrativos desde ordenadores Windows, Mac, tabletas y teléfonos móviles.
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
            src="/images/convertir-imagen-a-pdf.webp"
            alt="Convertir imagen a pdf y convertidor de fotos a pdf online gratis"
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

        {/* Sección H2 - 1 */}
        <h2 className="fotos-a-pdf-26">
          Cómo usar nuestro convertidor de fotos a pdf paso a paso
        </h2>https://www.ilovepdf.com/pt/jpg_para_pdf

        <p className="fotos-a-pdf-27">
          El proceso para utilizar nuestro <strong>convertidor de fotos a pdf</strong> es completamente intuitivo y no requiere conocimientos técnicos previos. Primero, pulsa el botón de selección o arrastra tus archivos para transformar <strong>de jpeg a pdf</strong> o utilizar la función <strong>fotos to pdf</strong>. Nuestro sistema permite <strong>convertir a jpg a pdf</strong> y <strong>convertir un jpg a pdf</strong> en un par de clics, mostrando cada fotografía en tarjetas individuales donde puedes comprobar el nombre del archivo y su peso exacto antes de crear el documento final.
        </p>

        <p className="fotos-a-pdf-27">
          Una vez cargados tus archivos, puedes aprovechar nuestro <strong>conversor jpg a pdf</strong> incluso si realizaste una búsqueda rápida como <strong>pgj a pdf</strong>; la herramienta admite todos los formatos fotográficos habituales. Con este <strong>convertidor jpg pdf</strong> podrás <strong>convertir en jpg a pdf</strong>, aplicar la opción <strong>jpg convertir a pdf</strong> con giros de noventa grados o <strong>convertir en jpg en pdf</strong> ordenando cada hoja mediante los botones de subir y bajar para que tu archivo resultante tenga una secuencia impecable.
        </p>

        {/* Sección H2 - 2 */}
        <h2 className="fotos-a-pdf-26">
          Ventajas de convertir foto a pdf y pasar imagen a pdf sin perder nitidez
        </h2>

        <p className="fotos-a-pdf-27">
          Cuando decides <strong>convertir foto a pdf</strong> o <strong>pasar foto a pdf</strong> mediante procesamiento local en el navegador, obtienes una combinación insuperable de velocidad y confidencialidad. Muchas personas necesitan <strong>convertir foto en pdf</strong> o <strong>pasar imagen a pdf</strong> cuando trabajan con recibos bancarios, identificaciones personales, contratos firmados o apuntes académicos que no deben exponerse en servidores de terceros. Nuestro <strong>convertidor de imagen a pdf</strong> ejecuta toda la conversión dentro de tu propio dispositivo.
        </p>

        <p className="fotos-a-pdf-27">
          Además, esta plataforma permite <strong>crear pdf con imagenes</strong> y <strong>convertir fotos a pdf</strong> ajustando automáticamente las dimensiones de cada página a las proporciones reales de la fotografía, evitando recortes laterales o bordes deformados. Gracias a ello, puedes <strong>convertir imagen a pdf gratis</strong> con resultados limpios, sin marcas de agua invasivas y con la precisión de un <strong>convertidor de jpg a pdf</strong> diseñado para máxima eficiencia.
        </p>

        {/* Sección H2 - 3 */}
        <h2 className="fotos-a-pdf-26">
          Compatibilidad multiformato: de foto a pdf, PNG, TIFF, BMP y lotes de imágenes
        </h2>

        <p className="fotos-a-pdf-27">
          Nuestra herramienta abarca todas las necesidades cotidianas de digitalización, permitiéndote transformar <strong>de foto a pdf</strong>, <strong>convertir png a pdf</strong> y <strong>pasar de jpg a pdf</strong> en una misma sesión de trabajo. Si dispones de álbumes completos o catálogos comerciales, puedes <strong>convertir fotos en pdf</strong>, <strong>transformar imagen a pdf</strong> y <strong>pasar jpg a pdf</strong> seleccionando decenas de archivos simultáneamente. Asimismo, facilita el cambio <strong>pasar de imagen a pdf</strong> y la función para <strong>unir fotos en pdf</strong> en un documento continuo y fácil de compartir.
        </p>

        <p className="fotos-a-pdf-27">
          Quienes buscan una solución <strong>jpg a pdf online</strong> y <strong>jpg a pdf gratis</strong> también valoran poder <strong>unir imagenes en pdf</strong> y generar compilaciones <strong>fotos pdf</strong> con calidad profesional. Nuestro servicio de <strong>imagen a pdf gratis</strong> facilita <strong>convertir jpg a pdf free</strong>, <strong>pasar png a pdf</strong> y <strong>unir jpg a pdf</strong> sin restricciones diarias, además de permitir <strong>convertir jpg en pdf gratis</strong>, <strong>convertir tiff a pdf</strong> y <strong>convertir bmp a pdf</strong> desde cualquier navegador moderno.
        </p>

        {/* Sección H2 - 4 */}
        <h2 className="fotos-a-pdf-26">
          Alternativa privada y ultrarrápida para pasar de img a pdf en segundos
        </h2>

        <p className="fotos-a-pdf-27">
          Si trabajas habitualmente con capturas móviles o archivos descargados de mensajería, saber cómo <strong>pasar de img a pdf</strong> agiliza enormemente tus tareas administrativas y escolares. Nuestro <strong>convertidor de img a pdf</strong> permite <strong>convertir img a pdf gratis</strong>, <strong>unir imagenes a pdf</strong> y <strong>convertir imágenes a pdf gratis</strong> con tiempos de respuesta inferiores a un segundo, ofreciendo una interfaz luminosa, clara y 100% accesible desde cualquier pantalla táctil o de escritorio.
        </p>

        <p className="fotos-a-pdf-27">
          Para aquellos usuarios acostumbrados a herramientas populares como <strong>i love pdf de jpg a pdf</strong> o que suelen buscar <strong>ilovepdf jpg a pdf</strong> y <strong>i love pdf jpg a pdf</strong>, nuestra aplicación representa una alternativa directa y completamente privada. Aquí puedes organizar, rotar y ensamblar tus documentos portátiles sin esperar colas en la nube ni comprometer la privacidad de tus archivos personales.
        </p>
      </section>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p> También puede encontrar estas herramientas y guías útiles:</p>

        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/word-to-pdf-transfer-from-conversion-word-to-pdf"> palabra a pdf </a>
        <a href="/pdf-to-image"> convertir pdf a imagen </a>
      `),
          }}
        />
      </div>

      <p className="maintenance-1">
        Puedes probar más herramientas externas i love pdf de jpg a pdf
        <a
          href="https://www.ilovepdf.com/jpg_to_pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          i love pdf de jpg a pdf
        </a>
        .
      </p>

      {/* Sección de Preguntas Frecuentes (FAQ) con Acordeón Accesible */}
      <section className="fotos-a-pdf-28" aria-labelledby="fotos-a-pdf-faq-title">
        <h2 id="fotos-a-pdf-faq-title" className="fotos-a-pdf-29">
          Preguntas Frecuentes sobre Convertir Imagen y Fotos a PDF
        </h2>

        {esFotosAPdfFaqs.map((faq, idx) => {
          const isOpen = openFaqIndex === idx;
          const panelId = `fotos-a-pdf-faq-panel-${idx}`;
          const btnId = `fotos-a-pdf-faq-btn-${idx}`;

          return (
            <div key={idx} className="fotos-a-pdf-30">
              <h3>
                <button
                  type="button"
                  id={btnId}
                  className="fotos-a-pdf-31"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(idx)}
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
                  className="fotos-a-pdf-32"
                >
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </main>
  );
}