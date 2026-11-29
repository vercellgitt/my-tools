"use client";

import React, { useEffect, useRef, useState } from "react";
import "./style.css";
import { ptFotoEmPdfFaqs } from "./faq";
import DOMPurify from "isomorphic-dompurify";

interface SelectedImageItem {
  id: string;
  name: string;
  size: number;
  src: string;
  rotation: number;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

function loadHtmlImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Falha ao carregar imagem"));
    img.src = src;
  });
}

function dataUrlToUint8Array(dataUrl: string): Uint8Array {
  const base64 = dataUrl.split(",")[1] || "";
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/**
 * Gerador PDF 1.4 puro em memória (zero dependências externas / zero CDN)
 */
function buildPdfFromJpegs(
  pages: Array<{ bytes: Uint8Array; width: number; height: number }>
): Blob {
  const encoder = new TextEncoder();
  const chunks: Uint8Array<ArrayBuffer>[] = [];
  const offsets: number[] = [0];
  let currentOffset = 0;

  const pushText = (text: string) => {
    const encoded = new Uint8Array(encoder.encode(text));
    chunks.push(encoded);
    currentOffset += encoded.length;
  };

  const pushBinary = (data: Uint8Array) => {
    const copy = new Uint8Array(data.length);
    copy.set(data);
    chunks.push(copy);
    currentOffset += copy.length;
  };

  pushText("%PDF-1.4\n%\xFF\xFF\xFF\xFF\n");

  const totalPages = pages.length;
  const totalObjects = 2 + totalPages * 3;
  const pageObjectIds: number[] = [];

  for (let i = 0; i < totalPages; i++) {
    pageObjectIds.push(3 + i * 3);
  }

  // Objeto 1: Catalog
  offsets[1] = currentOffset;
  pushText("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

  // Objeto 2: Pages
  offsets[2] = currentOffset;
  const kidsRef = pageObjectIds.map((id) => `${id} 0 R`).join(" ");
  pushText(
    `2 0 obj\n<< /Type /Pages /Kids [${kidsRef}] /Count ${totalPages} >>\nendobj\n`
  );

  // Objetos de cada página
  for (let i = 0; i < totalPages; i++) {
    const page = pages[i];
    const pageObjId = 3 + i * 3;
    const contentObjId = pageObjId + 1;
    const imageObjId = pageObjId + 2;

    const w = Math.max(1, Math.round(page.width));
    const h = Math.max(1, Math.round(page.height));

    // Page Object
    offsets[pageObjId] = currentOffset;
    pushText(
      `${pageObjId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${w} ${h}] /Resources << /XObject << /Im0 ${imageObjId} 0 R >> >> /Contents ${contentObjId} 0 R >>\nendobj\n`
    );

    // Content Stream Object
    const contentStream = `q\n${w} 0 0 ${h} 0 0 cm\n/Im0 Do\nQ\n`;
    const contentBytes = encoder.encode(contentStream);
    offsets[contentObjId] = currentOffset;
    pushText(
      `${contentObjId} 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n`
    );
    pushBinary(contentBytes);
    pushText("endstream\nendobj\n");

    // Image XObject (DCTDecode / JPEG)
    offsets[imageObjId] = currentOffset;
    pushText(
      `${imageObjId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${page.bytes.length} >>\nstream\n`
    );
    pushBinary(page.bytes);
    pushText("\nendstream\nendobj\n");
  }

  const xrefOffset = currentOffset;
  pushText(`xref\n0 ${totalObjects + 1}\n`);
  pushText("0000000000 65535 f \n");
  for (let i = 1; i <= totalObjects; i++) {
    const padded = String(offsets[i]).padStart(10, "0");
    pushText(`${padded} 00000 n \n`);
  }

  pushText(
    `trailer\n<< /Size ${totalObjects + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`
  );

  return new Blob(chunks, { type: "application/pdf" });
}

export default function FotoEmPdfTool() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [images, setImages] = useState<SelectedImageItem[]>([]);
  const [isConverting, setIsConverting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [pdfUrl, setPdfUrl] = useState<string>("");
  const [pdfSizeText, setPdfSizeText] = useState<string>("");
  const [hasConvertedCurrentSet, setHasConvertedCurrentSet] = useState(false);
  const [toastMessage, setToastMessage] = useState<string>("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  useEffect(() => {
    return () => {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }
    };
  }, [pdfUrl]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? "" : prev));
    }, 2000);
  };

  const handleOpenPicker = () => {
    fileInputRef.current?.click();
  };

  const processFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;

    const validFiles = Array.from(fileList).filter((file) =>
      file.type.startsWith("image/")
    );

    if (validFiles.length === 0) {
      showToast("Selecione apenas arquivos de imagem válidos.");
      return;
    }

    setHasConvertedCurrentSet(false);
    if (pdfUrl) {
      URL.revokeObjectURL(pdfUrl);
      setPdfUrl("");
    }

    validFiles.forEach((file, idx) => {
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

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    processFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const markModified = () => {
    setHasConvertedCurrentSet(false);
    if (pdfUrl) {
      URL.revokeObjectURL(pdfUrl);
      setPdfUrl("");
    }
  };

  const handleRemove = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    markModified();
    showToast("Imagem removida da lista.");
  };

  const handleMoveUp = (index: number) => {
    if (index <= 0) return;
    setImages((prev) => {
      const next = [...prev];
      [next[index - 1], next[index]] = [next[index], next[index - 1]];
      return next;
    });
    markModified();
  };

  const handleMoveDown = (index: number) => {
    if (index >= images.length - 1) return;
    setImages((prev) => {
      const next = [...prev];
      [next[index], next[index + 1]] = [next[index + 1], next[index]];
      return next;
    });
    markModified();
  };

  const handleRotate = (index: number, delta: number) => {
    setImages((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, rotation: (item.rotation + delta + 360) % 360 } : item
      )
    );
    markModified();
  };

  const handleConvertToPdf = async () => {
    if (images.length === 0 || isConverting) return;

    setIsConverting(true);
    setProgress(5);

    try {
      const processedPages: Array<{
        bytes: Uint8Array;
        width: number;
        height: number;
      }> = [];

      for (let i = 0; i < images.length; i++) {
        const item = images[i];
        const imgEl = await loadHtmlImage(item.src);

        const isQuarterTurn = item.rotation % 180 !== 0;
        const targetWidth = isQuarterTurn ? imgEl.naturalHeight : imgEl.naturalWidth;
        const targetHeight = isQuarterTurn ? imgEl.naturalWidth : imgEl.naturalHeight;

        const canvas = document.createElement("canvas");
        canvas.width = targetWidth;
        canvas.height = targetHeight;

        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, targetWidth, targetHeight);
          ctx.translate(targetWidth / 2, targetHeight / 2);
          ctx.rotate((item.rotation * Math.PI) / 180);
          ctx.drawImage(
            imgEl,
            -imgEl.naturalWidth / 2,
            -imgEl.naturalHeight / 2
          );
        }

        const jpegDataUrl = canvas.toDataURL("image/jpeg", 0.92);
        const jpegBytes = dataUrlToUint8Array(jpegDataUrl);

        processedPages.push({
          bytes: jpegBytes,
          width: targetWidth,
          height: targetHeight,
        });

        const currentPct = Math.round(((i + 1) / images.length) * 90);
        setProgress(currentPct);
      }

      const pdfBlob = buildPdfFromJpegs(processedPages);
      const url = URL.createObjectURL(pdfBlob);

      setProgress(100);
      setPdfUrl(url);
      setPdfSizeText(formatBytes(pdfBlob.size));
      setHasConvertedCurrentSet(true);
      showToast("PDF gerado com sucesso!");
    } catch {
      showToast("Erro ao processar imagens. Tente novamente.");
    } finally {
      window.setTimeout(() => {
        setIsConverting(false);
        setProgress(0);
      }, 250);
    }
  };

  const handleDownloadPdf = () => {
    if (!pdfUrl) return;
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "fotos-convertidas.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Download do PDF iniciado.");
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="foto-em-pdf-1">
      {/* Área funcional da ferramenta - sem textos antes */}
      <section aria-label="Conversor de fotos para PDF">
        <div
          className="foto-em-pdf-2"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          role="region"
          aria-label="Área de envio de imagens"
        >
          <div className="foto-em-pdf-3" aria-hidden="true">
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="12" y1="18" x2="12" y2="12" />
              <line x1="9" y1="15" x2="15" y2="15" />
            </svg>
          </div>

          <div className="foto-em-pdf-4">Envie suas fotos ou arraste aqui</div>
          <p className="foto-em-pdf-5">
            Suporta JPG, JPEG, PNG, WebP e GIF com processamento instantâneo no navegador
          </p>

          <label htmlFor="foto-em-pdf-input" className="foto-em-pdf-36">
            Selecionar arquivos de imagem para converter em PDF
          </label>
          <input
            ref={fileInputRef}
            id="foto-em-pdf-input"
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={(e) => processFiles(e.target.files)}
          />

          <button
            type="button"
            className="foto-em-pdf-6"
            onClick={handleOpenPicker}
          >
            Selecionar Imagens
          </button>
        </div>

        {images.length > 0 && (
          <>
            <div className="foto-em-pdf-7" role="status" aria-live="polite">
              <span>Total de imagens selecionadas:</span>
              <strong>{images.length}</strong>
            </div>

            <div className="foto-em-pdf-8">
              {images.map((img, index) => (
                <article key={img.id} className="foto-em-pdf-9">
                  <div className="foto-em-pdf-10">
                    <img
                      src={img.src}
                      alt={`Pré-visualização da página ${index + 1}: ${img.name}`}
                      className="foto-em-pdf-11"
                      style={{ transform: `rotate(${img.rotation}deg)` }}
                    />
                  </div>

                  <div className="foto-em-pdf-12">
                    <p className="foto-em-pdf-13" title={img.name}>
                      {index + 1}. {img.name}
                    </p>
                    <p className="foto-em-pdf-14">{formatBytes(img.size)}</p>
                  </div>

                  <div
                    className="foto-em-pdf-15"
                    role="group"
                    aria-label={`Controles da imagem ${index + 1}`}
                  >
                    <button
                      type="button"
                      className="foto-em-pdf-16"
                      onClick={() => handleMoveUp(index)}
                      disabled={index === 0}
                      aria-label={`Mover imagem ${index + 1} para cima`}
                      title="Mover para cima"
                    >
                      Subir
                    </button>
                    <button
                      type="button"
                      className="foto-em-pdf-16"
                      onClick={() => handleMoveDown(index)}
                      disabled={index === images.length - 1}
                      aria-label={`Mover imagem ${index + 1} para baixo`}
                      title="Mover para baixo"
                    >
                      Descer
                    </button>
                    <button
                      type="button"
                      className="foto-em-pdf-16"
                      onClick={() => handleRotate(index, -90)}
                      aria-label={`Girar imagem ${index + 1} 90 graus à esquerda`}
                      title="Girar à esquerda"
                    >
                      ⟲
                    </button>
                    <button
                      type="button"
                      className="foto-em-pdf-16"
                      onClick={() => handleRotate(index, 90)}
                      aria-label={`Girar imagem ${index + 1} 90 graus à direita`}
                      title="Girar à direita"
                    >
                      ⟳
                    </button>
                    <button
                      type="button"
                      className="foto-em-pdf-17"
                      onClick={() => handleRemove(index)}
                      aria-label={`Excluir imagem ${index + 1}`}
                      title="Excluir imagem"
                    >
                      Excluir
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="foto-em-pdf-18">
              <button
                type="button"
                className="foto-em-pdf-19"
                onClick={handleOpenPicker}
              >
                Adicionar mais imagens
              </button>

              {!hasConvertedCurrentSet && (
                <button
                  type="button"
                  className="foto-em-pdf-20"
                  onClick={handleConvertToPdf}
                >
                  Converter em PDF
                </button>
              )}
            </div>
          </>
        )}

        {isConverting && (
          <div
            className="foto-em-pdf-21"
            role="dialog"
            aria-modal="true"
            aria-labelledby="foto-em-pdf-progress-title"
          >
            <h2 id="foto-em-pdf-progress-title" className="foto-em-pdf-4">
              Convertendo suas fotos em PDF...
            </h2>
            <div
              className="foto-em-pdf-22"
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="foto-em-pdf-23"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="foto-em-pdf-5">{progress}% concluído</p>
          </div>
        )}

        {hasConvertedCurrentSet && pdfUrl && (
          <div className="foto-em-pdf-24" role="status" aria-live="polite">
            <h2 className="foto-em-pdf-25">PDF criado com sucesso!</h2>
            <p className="foto-em-pdf-26">
              Total de páginas: <strong>{images.length}</strong> | Tamanho final:{" "}
              <strong>{pdfSizeText}</strong>
            </p>
            <button
              type="button"
              className="foto-em-pdf-6"
              onClick={handleDownloadPdf}
            >
              Baixar Arquivo PDF
            </button>
          </div>
        )}
      </section>

      {toastMessage && (
        <div className="foto-em-pdf-27" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}

      {/* Conteúdo Educacional e SEO abaixo da ferramenta */}
      <article className="foto-em-pdf-28">
        <h1 className="foto-em-pdf-29">
          Transformando Foto em PDF Online Grátis – Converter Imagem e JPG para PDF
        </h1>

        <p className="foto-em-pdf-31">
          Se você está <strong>transformando foto em pdf</strong> no dia a dia, nossa
          ferramenta online oferece uma solução rápida, gratuita e totalmente privada para{" "}
          <strong>transformar foto em pdf</strong>, <strong>converter jpg em pdf</strong> e{" "}
          <strong>transformar jpg em pdf</strong> sem instalar programas. Seja para
          passar <strong>de imagem a pdf</strong>, usar um{" "}
          <strong>conversor jpg pdf</strong> confiável ou converter{" "}
          <strong>jpg para pdf</strong> e <strong>fotos to pdf</strong>, você pode{" "}
          <strong>transformar em jpg em pdf</strong> qualquer documento em segundos,
          mantendo a relação entre <strong>foto e pdf</strong> sempre nítida e organizada.
        </p>

        <p className="foto-em-pdf-31">
          Com suporte completo para <strong>imagem para pdf</strong>,{" "}
          <strong>foto para pdf</strong>, <strong>converter foto em pdf</strong> e{" "}
          <strong>transformar imagem em pdf</strong>, a plataforma permite salvar{" "}
          <strong>foto em pdf</strong>, transformar <strong>jpg em pdf</strong> e
          organizar <strong>imagem em pdf</strong> diretamente no navegador. Você também
          pode <strong>converter imagem para pdf</strong>,{" "}
          <strong>converter jpg para pdf</strong>, <strong>juntar jpg em pdf</strong>,{" "}
          <strong>juntar imagens em pdf</strong>, <strong>juntar fotos em pdf</strong> e{" "}
          <strong>transformar png em pdf</strong> com controle total de ordem e rotação
          para gerar qualquer <strong>imagem pdf</strong> ou reunir{" "}
          <strong>fotos para pdf</strong> e <strong>imagens para pdf</strong> em um
          único arquivo contínuo.
        </p>

        <p className="foto-em-pdf-31">
          Quem busca organizar <strong>imagens em pdf</strong> e{" "}
          <strong>converter imagens para pdf</strong> com a mesma praticidade de
          soluções conhecidas como <strong>i love pdf jpg para pdf</strong> encontra
          aqui um ambiente leve para criar <strong>imagens pdf</strong>, salvar{" "}
          <strong>foto empdf</strong> ou <strong>jpgem pdf</strong>,{" "}
          <strong>juntar imagem</strong> e gerar um <strong>pdf imagem</strong> perfeito.
          Também atendemos quem procura <strong>transformar jpg e pdf</strong>,{" "}
          <strong>transformar jpgem pdf</strong>,{" "}
          <strong>transformarimagem em pdf</strong>, <strong>unir imagens</strong>,{" "}
          <strong>converter imagem pdf</strong>, <strong>converter imagem empdf</strong>{" "}
          e utilizar um <strong>imagem pdf converter</strong> ou{" "}
          <strong>imagem to pdf online</strong> com carregamento instantâneo.
        </p>

        <h2 className="foto-em-pdf-30">
          Como Transformar Foto em PDF e Converter JPG para PDF Passo a Passo
        </h2>

        <p className="foto-em-pdf-31">
          O processo para <strong>transformar foto em pdf</strong> e{" "}
          <strong>converter jpg para pdf</strong> foi desenhado para ser intuitivo em
          qualquer dispositivo. Primeiro, clique no botão de seleção ou arraste suas
          fotografias para a área tracejada acima. Nossa ferramenta aceita múltiplos
          arquivos simultaneamente, permitindo reunir recibos, contratos, páginas de
          livros, documentos de identificação e capturas de tela em um único lote de
          trabalho sem etapas complicadas.
        </p>

        <p className="foto-em-pdf-31">
          Logo após o carregamento, cada página aparece em uma grade organizada onde
          você pode conferir o nome, o tamanho e a orientação visual antes de{" "}
          <strong>converter imagem para pdf</strong>. Utilize os botões de subir e
          descer para definir a sequência exata das folhas ou clique nos controles de
          rotação de noventa graus para corrigir fotos capturadas na vertical ou
          horizontal invertida. Assim que estiver satisfeito com a organização, acione o
          botão de conversão e baixe seu documento pronto.
        </p>

        <h2 className="foto-em-pdf-30">
          Vantagens de Juntar Imagens em PDF e Unir Imagens em um Único Arquivo
        </h2>

        <p className="foto-em-pdf-31">
          Optar por <strong>juntar imagens em pdf</strong> e{" "}
          <strong>unir imagens</strong> em um só arquivo resolve um dos problemas mais
          comuns no envio de documentos digitais: anexos espalhados e fora de ordem. Ao{" "}
          <strong>juntar fotos em pdf</strong> ou <strong>juntar jpg em pdf</strong>,
          você garante que o destinatário leia cada folha na sequência exata em que foi
          planejada, seja em um computador desktop, tablet ou smartphone.
        </p>

        <p className="foto-em-pdf-31">
          Além da organização visual, reunir <strong>imagens em pdf</strong> facilita o
          envio em portais acadêmicos, sistemas bancários, processos seletivos de
          emprego e plataformas governamentais que exigem um único arquivo consolidado.
          O formato PDF preserva as dimensões originais de cada fotografia e evita
          cortes indesejados nas bordas durante a visualização ou impressão.
        </p>

        <h2 className="foto-em-pdf-30">
          Privacidade Total e Desempenho Instantâneo no Conversor JPG PDF
        </h2>

        <p className="foto-em-pdf-31">
          Diferente de serviços tradicionais de <strong>imagem to pdf online</strong> que
          enviam suas fotografias para servidores remotos, nosso{" "}
          <strong>conversor jpg pdf</strong> executa toda a montagem binária do
          documento diretamente na memória do seu navegador. Isso significa que seus
          documentos pessoais, comprovantes financeiros e fotos privadas nunca saem do
          seu computador ou celular durante a conversão.
        </p>

        <p className="foto-em-pdf-31">
          Essa arquitetura local também elimina filas de espera e reduz drasticamente o
          consumo de internet móvel. Mesmo em conexões mais lentas, o processamento de{" "}
          <strong>jpg para pdf</strong> e <strong>transformar png em pdf</strong> ocorre
          em menos de um segundo para arquivos individuais, entregando um documento
          limpo, sem marcas d&apos;água e compatível com todos os leitores de PDF do
          mercado.
        </p>

        <h2 className="foto-em-pdf-30">
          Dicas Práticas para Digitalizar Documentos e Melhorar a Qualidade do PDF
        </h2>

        <p className="foto-em-pdf-31">
          Para obter resultados profissionais ao <strong>converter foto em pdf</strong> a
          partir de folhas impressas, fotografe o documento em um ambiente bem
          iluminado e posicione a câmera paralela ao papel para evitar distorções nas
          bordas. Prefira fundos neutros e contrastantes para que o enquadramento da
          página fique claro e legível mesmo em telas menores.
        </p>

        <p className="foto-em-pdf-31">
          Antes de finalizar a criação do seu <strong>pdf imagem</strong>, revise cada
          miniatura na pré-visualização para confirmar se textos pequenos, assinaturas e
          códigos de barras estão nítidos e na posição correta de leitura. Com esses
          cuidados simples, seus arquivos gerados estarão sempre prontos para
          arquivamento seguro, compartilhamento rápido e impressão de alta qualidade.
        </p>

        {/* Internal and External Links */}
<div className="maintenance-1">
  <p>
    Você também pode encontrar estas ferramentas e guias úteis:
  </p>

  <p
    dangerouslySetInnerHTML={{
      __html: DOMPurify.sanitize(`
        <a href="/word-to-pdf-transfer-from-conversion-word-to-pdf
"> Palavra para PDF </a>
        <a href="/pdf-to-image"> PDF para imagem </a>
      `)
    }}
  />
</div>

<p className="maintenance-1">
Você pode experimentar mais ferramentas externas i love pdf jpg para pdf
<a href="https://www.ilovepdf.com/pt/jpg_para_pdf" target="_blank" rel="noopener noreferrer">
i love pdf jpg para pdf
</a>.
</p>

        {/* Seção de Perguntas Frequentes (FAQ) em H2 com Accordion acessível */}
        <section className="foto-em-pdf-32" aria-labelledby="foto-em-pdf-faq-heading">
          <h2 id="foto-em-pdf-faq-heading" className="foto-em-pdf-30">
            Perguntas Frequentes sobre Transformando Foto em PDF e Conversão de Imagens
          </h2>

          {ptFotoEmPdfFaqs.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            const panelId = `foto-em-pdf-faq-panel-${idx}`;
            const buttonId = `foto-em-pdf-faq-btn-${idx}`;

            return (
              <div key={item.keyword} className="foto-em-pdf-33">
                <button
                  id={buttonId}
                  type="button"
                  className="foto-em-pdf-34"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="foto-em-pdf-35"
                  >
                    <p className="foto-em-pdf-31">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </article>
    </div>
  );
}