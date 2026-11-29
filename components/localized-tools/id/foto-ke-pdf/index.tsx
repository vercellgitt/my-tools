"use client";

import React, { useState, useRef } from "react";
import "./style.css";
import { idFotoKePdfFaqs } from "./faq";
import DOMPurify from "isomorphic-dompurify";

interface UploadedImage {
  id: string;
  name: string;
  size: number;
  src: string;
  rotation: number;
}

export default function FotoKePdfTool() {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [pdfBlobUrl, setPdfBlobUrl] = useState<string | null>(null);
  const [pageCount, setPageCount] = useState<number>(0);
  const [isDragging, setIsDragging] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const processFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;

    const validFiles = Array.from(fileList).filter((file) =>
      file.type.startsWith("image/")
    );

    if (validFiles.length === 0) return;

    setPdfBlobUrl(null);
    setIsLoading(false);

    validFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result;
        if (typeof result === "string") {
          setImages((prev) => [
            ...prev,
            {
              id: `${file.name}-${Date.now()}-${Math.random()}`,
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
    processFiles(e.target.files);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    processFiles(e.dataTransfer.files);
  };

  const handleRemove = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    setImages((prev) => {
      const updated = [...prev];
      [updated[index], updated[index - 1]] = [updated[index - 1], updated[index]];
      return updated;
    });
  };

  const handleMoveDown = (index: number) => {
    setImages((prev) => {
      if (index >= prev.length - 1) return prev;
      const updated = [...prev];
      [updated[index], updated[index + 1]] = [updated[index + 1], updated[index]];
      return updated;
    });
  };

  const handleRotate = (index: number, delta: number) => {
    setImages((prev) =>
      prev.map((img, i) =>
        i === index ? { ...img, rotation: (img.rotation + delta) % 360 } : img
      )
    );
  };

  const loadImageElement = (src: string): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.src = src;
      img.onload = () => resolve(img);
      img.onerror = reject;
    });
  };

  const handleConvertToPdf = async () => {
    if (images.length === 0) return;

    setIsLoading(true);
    setPdfBlobUrl(null);

    try {
      // Dynamic import keeps initial page load under 1 second
      const { jsPDF } = await import("jspdf");
      let pdf: InstanceType<typeof jsPDF> | null = null;

      for (let i = 0; i < images.length; i++) {
        const item = images[i];
        const imgEl = await loadImageElement(item.src);

        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (!ctx) continue;

        const isRotated90 = Math.abs(item.rotation) % 180 !== 0;
        const pageWidth = isRotated90 ? imgEl.height : imgEl.width;
        const pageHeight = isRotated90 ? imgEl.width : imgEl.height;

        canvas.width = pageWidth;
        canvas.height = pageHeight;

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, pageWidth, pageHeight);

        ctx.translate(pageWidth / 2, pageHeight / 2);
        ctx.rotate((item.rotation * Math.PI) / 180);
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
      console.error("Gagal mengonversi foto ke PDF:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (!pdfBlobUrl) return;
    const link = document.createElement("a");
    link.href = pdfBlobUrl;
    link.download = "foto-ke-pdf-dokumen.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="foto-ke-pdf-1">
      {/* Main Interactive Tool Box - No text above tool as requested */}
      <section className="foto-ke-pdf-2" aria-label="Alat Konverter Foto ke PDF">
        {!isLoading && !pdfBlobUrl && (
          <div
            className={`foto-ke-pdf-3 ${isDragging ? "foto-ke-pdf-dragover" : ""}`}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            aria-label="Area unggah foto ke PDF. Klik atau seret file gambar ke sini."
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
          >
            <div className="foto-ke-pdf-4" aria-hidden="true">
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <path d="M12 18v-6" />
                <path d="m9 15 3-3 3 3" />
              </svg>
            </div>

            <div className="foto-ke-pdf-5">Unggah Foto atau Gambar Anda</div>
            <p className="foto-ke-pdf-6">
              Mendukung JPG, JPEG, PNG, WebP, dan GIF — Seret &amp; Lepas atau Pilih File
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              className="foto-ke-pdf-sr-only"
              aria-label="Pilih file gambar dari perangkat"
            />

            <button
              type="button"
              className="foto-ke-pdf-7"
              onClick={(e) => {
                e.stopPropagation();
                fileInputRef.current?.click();
              }}
            >
              Pilih Gambar Sekarang
            </button>
          </div>
        )}

        {/* Image Counter */}
        {!isLoading && !pdfBlobUrl && images.length > 0 && (
          <div className="foto-ke-pdf-8" role="status" aria-live="polite">
            <span>Total gambar siap dikonversi:</span>
            <strong>{images.length} Halaman</strong>
          </div>
        )}

        {/* Image Preview Grid */}
        {!isLoading && !pdfBlobUrl && images.length > 0 && (
          <div className="foto-ke-pdf-9" role="list" aria-label="Daftar pratinjau gambar">
            {images.map((img, index) => (
              <article key={img.id} className="foto-ke-pdf-10" role="listitem">
                <div className="foto-ke-pdf-11">
                  <img
                    src={img.src}
                    alt={`Pratinjau halaman ${index + 1}: ${img.name}`}
                    style={{ transform: `rotate(${img.rotation}deg)` }}
                  />
                </div>

                <div className="foto-ke-pdf-12">
                  <p className="foto-ke-pdf-12-title">{img.name}</p>
                  <p className="foto-ke-pdf-12-size">
                    {(img.size / 1024).toFixed(2)} KB • Halaman {index + 1}
                  </p>
                </div>

                <div className="foto-ke-pdf-13-bar">
                  <button
                    type="button"
                    className="foto-ke-pdf-13 foto-ke-pdf-14"
                    onClick={() => handleRemove(index)}
                    aria-label={`Hapus gambar ${img.name}`}
                  >
                    Hapus
                  </button>

                  <button
                    type="button"
                    className="foto-ke-pdf-13 foto-ke-pdf-15"
                    onClick={() => handleMoveUp(index)}
                    disabled={index === 0}
                    aria-label={`Geser ${img.name} ke atas`}
                  >
                    Naik
                  </button>

                  <button
                    type="button"
                    className="foto-ke-pdf-13 foto-ke-pdf-15"
                    onClick={() => handleMoveDown(index)}
                    disabled={index === images.length - 1}
                    aria-label={`Geser ${img.name} ke bawah`}
                  >
                    Turun
                  </button>

                  <button
                    type="button"
                    className="foto-ke-pdf-13 foto-ke-pdf-16"
                    onClick={() => handleRotate(index, -90)}
                    aria-label={`Putar ${img.name} ke kiri 90 derajat`}
                    title="Putar Kiri"
                  >
                    ⟲
                  </button>

                  <button
                    type="button"
                    className="foto-ke-pdf-13 foto-ke-pdf-16"
                    onClick={() => handleRotate(index, 90)}
                    aria-label={`Putar ${img.name} ke kanan 90 derajat`}
                    title="Putar Kanan"
                  >
                    ⟳
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Action Toolbar */}
        {!isLoading && !pdfBlobUrl && images.length > 0 && (
          <div className="foto-ke-pdf-17">
            <button
              type="button"
              className="foto-ke-pdf-18"
              onClick={() => fileInputRef.current?.click()}
            >
              + Tambah Gambar Lain
            </button>

            <button
              type="button"
              className="foto-ke-pdf-19"
              onClick={handleConvertToPdf}
            >
              Ubah Foto ke PDF ({images.length})
            </button>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="foto-ke-pdf-20" role="status" aria-live="assertive">
            <div className="foto-ke-pdf-21" aria-hidden="true"></div>
            <p className="foto-ke-pdf-5">Sedang Mengonversi Foto ke PDF...</p>
            <p className="foto-ke-pdf-6">Mohon tunggu sebentar, dokumen Anda sedang disusun.</p>
          </div>
        )}

        {/* Success & Download State */}
        {!isLoading && pdfBlobUrl && (
          <div className="foto-ke-pdf-22" role="region" aria-label="Hasil konversi PDF siap diunduh">
            <div className="foto-ke-pdf-23" aria-hidden="true">
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>

            <p className="foto-ke-pdf-5">Dokumen PDF Berhasil Dibuat!</p>
            <p className="foto-ke-pdf-6">
              Total halaman dalam dokumen: <strong>{pageCount} halaman</strong>
            </p>

            <div className="foto-ke-pdf-17">
              <button
                type="button"
                className="foto-ke-pdf-24"
                onClick={handleDownload}
              >
                Unduh File PDF Sekarang
              </button>

              <button
                type="button"
                className="foto-ke-pdf-18"
                onClick={() => setPdfBlobUrl(null)}
              >
                Atur Ulang Gambar
              </button>
            </div>
          </div>
        )}
      </section>

      {/* SEO & Educational Content Section Below the Tool */}
      <article className="foto-ke-pdf-25">
        <h1 className="foto-ke-pdf-26">
          Foto ke PDF – Cara Mengubah Foto ke PDF Online Gratis &amp; Cepat
        </h1>

        <p className="foto-ke-pdf-27">
          Mengetahui <strong>cara mengubah foto ke PDF</strong> kini menjadi kebutuhan penting bagi pelajar, mahasiswa, maupun pekerja kantoran di Indonesia. Melalui layanan <strong>foto ke PDF</strong> ini, Anda dapat melakukan <strong>ubah foto ke PDF</strong> serta <strong>scan foto ke PDF</strong> langsung dari peramban tanpa aplikasi tambahan. Baik Anda ingin memakai fitur <strong>foto topdf</strong>, <strong>gambar to pdf</strong>, maupun menyusun arsip <strong>foto pdf</strong>, alat kami mempermudah proses <strong>gambar ke pdf</strong> agar setiap <strong>foto jadi pdf</strong> dengan rapi. Selain mendukung kebutuhan <strong>merubah JPG ke PDF</strong>, platform ini juga memungkinkan Anda untuk <strong>ubah gambar ke PDF</strong> dan <strong>ubah foto jadi PDF</strong> sekaligus menjadi solusi lengkap <strong>gambarke pdf</strong> yang menjaga ketajaman asli dokumen Anda.
        </p>

        <p className="foto-ke-pdf-27">
          Dokumen berformat PDF memiliki keunggulan utama karena tampilannya selalu konsisten ketika dibuka di ponsel pintar, tablet, maupun komputer dengan sistem operasi apa pun. Berbeda dengan pengiriman gambar terpisah yang sering kali berantakan urutannya, satu berkas PDF menyatukan seluruh halaman secara berurutan sehingga jauh lebih profesional saat dikirimkan melalui email atau diunggah ke portal administrasi resmi.
        </p>

        <h2 className="foto-ke-pdf-28">
          Panduan Lengkap Cara Mengubah Foto ke PDF dalam Tiga Langkah Mudah
        </h2>

        <p className="foto-ke-pdf-27">
          Proses <strong>ubah foto ke PDF</strong> dirancang agar dapat digunakan oleh siapa saja tanpa keahlian teknis khusus. Pertama, tekan tombol pemilihan gambar di atas atau seret langsung berkas dari folder perangkat Anda ke dalam kotak unggahan. Anda bebas memilih satu gambar tunggal maupun puluhan foto sekaligus dalam format JPG, PNG, maupun WebP.
        </p>

        <p className="foto-ke-pdf-27">
          Kedua, periksa pratinjau setiap halaman yang muncul di layar. Jika terdapat posisi gambar yang miring akibat pengambilan kamera ponsel, gunakan tombol putar kiri atau putar kanan untuk meluruskannya. Anda juga dapat mengatur urutan halaman dengan tombol naik dan turun agar halaman sampul, identitas, dan lampiran berada pada posisi yang tepat sebelum menjalankan proses <strong>foto jadi pdf</strong>.
        </p>

        <p className="foto-ke-pdf-27">
          Ketiga, klik tombol konversi dan tunggu sesaat hingga sistem selesai menyusun dokumen. Setelah muncul notifikasi berhasil, tekan tombol unduh untuk menyimpan berkas PDF langsung ke memori perangkat Anda.
        </p>

        <h2 className="foto-ke-pdf-28">
          Keunggulan Scan Foto ke PDF untuk Dokumen Kerja dan Pendidikan
        </h2>

        <p className="foto-ke-pdf-27">
          Menggunakan fitur <strong>scan foto ke PDF</strong> sangat membantu ketika Anda perlu mengirimkan berkas fisik seperti kartu tanda penduduk, kartu keluarga, ijazah, transkrip nilai, maupun surat perjanjian kerja. Cukup ambil foto dokumen di tempat dengan pencahayaan yang terang dan merata, lalu unggah ke alat <strong>gambar to pdf</strong> kami untuk diubah menjadi dokumen digital siap kirim.
        </p>

        <p className="foto-ke-pdf-27">
          Bagi kalangan pelajar dan mahasiswa, layanan <strong>gambar ke pdf</strong> mempermudah pengumpulan tugas tulisan tangan atau rangkuman catatan kuliah ke platform pembelajaran daring. Seluruh lembar jawaban dapat digabungkan menjadi satu file terpadu sehingga dosen atau guru lebih mudah memeriksa hasil pekerjaan tanpa khawatir ada halaman yang terlewat.
        </p>

        <h2 className="foto-ke-pdf-28">
          Kualitas Tajam Saat Merubah JPG ke PDF Tanpa Watermark
        </h2>

        <p className="foto-ke-pdf-27">
          Salah satu kendala umum pada layanan daring lainnya adalah penurunan resolusi yang membuat tulisan kecil menjadi kabur setelah proses <strong>merubah JPG ke PDF</strong>. Alat kami membaca dimensi piksel asli dari setiap berkas sehingga teks maupun grafik pada hasil <strong>foto pdf</strong> tetap tajam dan nyaman dibaca.
        </p>

        <p className="foto-ke-pdf-27">
          Selain menjaga kejernihan visual, hasil konversi dari layanan <strong>ubah gambar ke PDF</strong> ini sepenuhnya bersih tanpa tanda air atau logo promosi yang mengganggu. Anda dapat langsung menggunakan dokumen tersebut untuk lamaran pekerjaan, pengajuan beasiswa, maupun arsip perusahaan secara profesional.
        </p>

        <h2 className="foto-ke-pdf-28">
          Privasi Terjamin dan Pemrosesan Instan untuk Ubah Foto Jadi PDF
        </h2>

        <p className="foto-ke-pdf-27">
          Keamanan data sensitif menjadi perhatian utama saat Anda melakukan <strong>ubah foto jadi PDF</strong> secara daring. Seluruh tahapan konversi pada alat <strong>foto topdf</strong> dan <strong>gambarke pdf</strong> ini berjalan langsung di sisi peramban pengguna tanpa mengunggah salinan gambar Anda ke server eksternal mana pun.
        </p>

        <p className="foto-ke-pdf-27">
          Karena tidak membutuhkan proses unggah dan unduh ke server jarak jauh, kecepatan konversi berlangsung sangat cepat dan hemat kuota internet. Begitu Anda menutup halaman ini, seluruh data sementara otomatis dibersihkan dari memori peramban sehingga kerahasiaan dokumen pribadi Anda tetap terlindungi sepenuhnya.
        </p>

        {/* Internal and External Links */}
<div className="maintenance-1">
  <p>
   Anda juga dapat menemukan alat dan panduan berguna berikut:
  </p>

  <p
    dangerouslySetInnerHTML={{
      __html: DOMPurify.sanitize(`
        <a href="/word-to-pdf-transfer-from-conversion-word-to-pdf
"> Kata ke PDF </a>
        <a href="/pdf-to-image"> Pdf ke gambar </a>
      `)
    }}
  />
</div>

        {/* Interactive Accessible FAQ Accordion */}
        <section className="foto-ke-pdf-29" aria-labelledby="faq-heading-id">
          <h2 id="faq-heading-id" className="foto-ke-pdf-28">
            Pertanyaan yang Sering Diajukan (FAQ) Seputar Foto ke PDF
          </h2>

          <div className="foto-ke-pdf-30">
            {idFotoKePdfFaqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              const answerId = `foto-ke-pdf-faq-answer-${index}`;
              const questionId = `foto-ke-pdf-faq-question-${index}`;

              return (
                <div key={index} className="foto-ke-pdf-31">
                  <button
                    type="button"
                    id={questionId}
                    className="foto-ke-pdf-32"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => toggleFaq(index)}
                  >
                    <span>{faq.question}</span>
                    <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>

                  {isOpen && (
                    <p
                      id={answerId}
                      role="region"
                      aria-labelledby={questionId}
                      className="foto-ke-pdf-33"
                    >
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </article>
    </div>
  );
}