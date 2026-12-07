"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { idealBodyWeightFaqs } from "./faq";
import "./style.css";

interface IdealBodyWeightResult {
  beratBadanIdeal: string;
  rentangBeratBadanNormal: string;
  beratBadanSaatIni: string;
  selisihBeratBadan: string;
  persentasePerbedaan: string;
  statusBeratBadan: string;
  rekomendasiKesehatan: string;
}

export default function IdealBodyWeightCalculatorTool() {
  const [gender, setGender] = useState<string>("");
  const [heightInput, setHeightInput] = useState<string>("");
  const [currentWeightInput, setCurrentWeightInput] = useState<string>("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [copiedNotice, setCopiedNotice] = useState<boolean>(false);

  const heightNum = Number(heightInput);
  const currentWeightNum = Number(currentWeightInput);

  const heightError =
    heightInput.trim() !== "" && (!Number.isFinite(heightNum) || heightNum < 50 || heightNum > 260)
      ? "Masukkan tinggi badan valid antara 50 hingga 260 cm."
      : "";

  const currentWeightError =
    currentWeightInput.trim() !== "" &&
    (!Number.isFinite(currentWeightNum) || currentWeightNum < 10 || currentWeightNum > 400)
      ? "Masukkan berat badan saat ini valid antara 10 hingga 400 kg."
      : "";

  const isCompleteValid =
    (gender === "male" || gender === "female") &&
    heightInput.trim() !== "" &&
    !heightError &&
    currentWeightInput.trim() !== "" &&
    !currentWeightError;

  const result = useMemo<IdealBodyWeightResult | null>(() => {
    if (!isCompleteValid) return null;

    const heightMeters = heightNum / 100;
    const minNormalKg = (18.5 * heightMeters * heightMeters).toFixed(1);
    const maxNormalKg = (24.9 * heightMeters * heightMeters).toFixed(1);

    const idealKgRaw =
      gender === "male"
        ? Math.max(40, 50 + 0.9 * (heightNum - 152.4))
        : Math.max(38, 45.5 + 0.9 * (heightNum - 152.4));
    const idealKg = idealKgRaw.toFixed(1);

    const diffRaw = Number((currentWeightNum - idealKgRaw).toFixed(1));
    const selisihText =
      diffRaw > 0
        ? `+${diffRaw.toFixed(1)} kg di atas berat badan ideal`
        : diffRaw < 0
        ? `${Math.abs(diffRaw).toFixed(1)} kg di bawah berat badan ideal`
        : "0.0 kg (tepat pada berat badan ideal)";

    const pctDiff = ((Math.abs(diffRaw) / idealKgRaw) * 100).toFixed(1);
    const pctText =
      diffRaw > 0
        ? `+${pctDiff}% lebih tinggi dari berat badan ideal`
        : diffRaw < 0
        ? `-${pctDiff}% lebih rendah dari berat badan ideal`
        : "0.0% selisih dari berat badan ideal";

    const bmiApprox = currentWeightNum / (heightMeters * heightMeters);
    let statusText = "";
    let rekomendasiText = "";

    if (bmiApprox < 18.5) {
      statusText = "Di bawah rentang normal";
      rekomendasiText =
        "Fokus pada peningkatan berat badan secara bertahap dengan asupan nutrisi seimbang, makanan padat gizi, dan latihan kekuatan.";
    } else if (bmiApprox < 25) {
      statusText = "Dalam rentang normal";
      rekomendasiText =
        "Pertahankan pola makan seimbang, aktivitas fisik rutin, hidrasi yang cukup, dan tidur berkualitas untuk menjaga stabilitas berat badan.";
    } else if (bmiApprox < 30) {
      statusText = "Di atas rentang normal";
      rekomendasiText =
        "Terapkan pengaturan porsi dan defisit kalori moderat, perbanyak serat sayur serta buah, dan tingkatkan aktivitas fisik harian.";
    } else {
      statusText = "Signifikan di atas rentang normal";
      rekomendasiText =
        "Susun target perubahan bertahap yang aman dan konsultasikan dengan dokter atau ahli gizi untuk panduan yang sesuai dengan kondisi Anda.";
    }

    return {
      beratBadanIdeal: `${idealKg} kg`,
      rentangBeratBadanNormal: `${minNormalKg} kg - ${maxNormalKg} kg`,
      beratBadanSaatIni: `${currentWeightNum.toFixed(1)} kg`,
      selisihBeratBadan: selisihText,
      persentasePerbedaan: pctText,
      statusBeratBadan: statusText,
      rekomendasiKesehatan: rekomendasiText,
    };
  }, [isCompleteValid, gender, heightNum, currentWeightNum]);

  const handleCopyResult = async () => {
    if (!result) return;
    const text = [
      `Berat Badan Ideal: ${result.beratBadanIdeal}`,
      `Rentang Berat Badan Normal: ${result.rentangBeratBadanNormal}`,
      `Berat Badan Saat Ini: ${result.beratBadanSaatIni}`,
      `Selisih Berat Badan: ${result.selisihBeratBadan}`,
      `Persentase Perbedaan: ${result.persentasePerbedaan}`,
      `Status Berat Badan: ${result.statusBeratBadan}`,
      `Rekomendasi Kesehatan: ${result.rekomendasiKesehatan}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
    } finally {
      setCopiedNotice(true);
      window.setTimeout(() => setCopiedNotice(false), 2000);
    }
  };

  const handleReset = () => {
    setGender("");
    setHeightInput("");
    setCurrentWeightInput("");
    setCopiedNotice(false);
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  const relatedLinksHtml = DOMPurify.sanitize(
    `<a href="/id/kalkulator-bmi">Kalkulator BMI Online – Cek &amp; Hitung Indeks Massa Tubuh</a><a href="/id/cara-hitung-bmi-wanita">Cara Hitung BMI Wanita &amp; Kebutuhan Kalori Harian</a>`
  );

  return (
    <section className="ideal-bb-wrapper" aria-label="Kalkulator Berat Badan Ideal">
      <header className="ideal-bb-header">
        <h1 className="ideal-bb-title">
          Kalkulator Berat Badan Ideal – Hitung Target &amp; Selisih Otomatis
        </h1>
        <p className="ideal-bb-subtitle">
          Hitung berat badan ideal, rentang normal, selisih kilogram, dan persentase perbedaan secara otomatis tanpa klik tombol.
        </p>
      </header>

      <div className="ideal-bb-panel">
        <div className="ideal-bb-grid">
          <div className="ideal-bb-field">
            <label htmlFor="ideal-gender" className="ideal-bb-label">
              Jenis Kelamin (Gender)
            </label>
            <select
              id="ideal-gender"
              className="ideal-bb-select"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            >
              <option value="">Pilih jenis kelamin</option>
              <option value="male">Laki-laki</option>
              <option value="female">Perempuan</option>
            </select>
          </div>

          <div className="ideal-bb-field">
            <label htmlFor="ideal-height" className="ideal-bb-label">
              Tinggi Badan (cm)
            </label>
            <input
              id="ideal-height"
              type="number"
              inputMode="decimal"
              min={50}
              max={260}
              step="0.1"
              placeholder="Contoh: 168"
              className="ideal-bb-input"
              value={heightInput}
              onChange={(e) => setHeightInput(e.target.value)}
            />
            {heightError && (
              <span className="ideal-bb-error" role="alert">
                {heightError}
              </span>
            )}
          </div>

          <div className="ideal-bb-field">
            <label htmlFor="ideal-current-weight" className="ideal-bb-label">
              Berat Badan Saat Ini (kg)
            </label>
            <input
              id="ideal-current-weight"
              type="number"
              inputMode="decimal"
              min={10}
              max={400}
              step="0.1"
              placeholder="Contoh: 64"
              className="ideal-bb-input"
              value={currentWeightInput}
              onChange={(e) => setCurrentWeightInput(e.target.value)}
            />
            {currentWeightError && (
              <span className="ideal-bb-error" role="alert">
                {currentWeightError}
              </span>
            )}
          </div>
        </div>

        <div className="ideal-bb-notice" role="note">
          <strong>Peringatan penting:</strong> Acuan berat badan ideal dan kategori BMI umum berlaku untuk orang dewasa. Hasil standar tidak berlaku langsung untuk anak dan remaja (persentil usia) maupun ibu hamil.
        </div>

        {result && (
          <div className="ideal-bb-results" aria-live="polite">
            <h2 className="ideal-bb-results-title">Hasil Perhitungan Berat Badan Ideal</h2>
            <div className="ideal-bb-outputs">
              <div className="ideal-bb-output-card">
                <span className="ideal-bb-output-label">Berat Badan Ideal</span>
                <p className="ideal-bb-output-value">{result.beratBadanIdeal}</p>
              </div>
              <div className="ideal-bb-output-card">
                <span className="ideal-bb-output-label">Rentang Berat Badan Normal</span>
                <p className="ideal-bb-output-value">{result.rentangBeratBadanNormal}</p>
              </div>
              <div className="ideal-bb-output-card">
                <span className="ideal-bb-output-label">Berat Badan Saat Ini</span>
                <p className="ideal-bb-output-value">{result.beratBadanSaatIni}</p>
              </div>
              <div className="ideal-bb-output-card">
                <span className="ideal-bb-output-label">Selisih Berat Badan</span>
                <p className="ideal-bb-output-value">{result.selisihBeratBadan}</p>
              </div>
              <div className="ideal-bb-output-card">
                <span className="ideal-bb-output-label">Persentase Perbedaan</span>
                <p className="ideal-bb-output-value">{result.persentasePerbedaan}</p>
              </div>
              <div className="ideal-bb-output-card">
                <span className="ideal-bb-output-label">Status Berat Badan</span>
                <p className="ideal-bb-output-value">{result.statusBeratBadan}</p>
              </div>
              <div className="ideal-bb-output-card ideal-bb-output-card--full">
                <span className="ideal-bb-output-label">Rekomendasi Kesehatan</span>
                <p className="ideal-bb-output-value">{result.rekomendasiKesehatan}</p>
              </div>
            </div>

            <div className="ideal-bb-actions">
              <button
                type="button"
                onClick={handleCopyResult}
                className="ideal-bb-btn-copy"
              >
                Copy Result
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="ideal-bb-btn-reset"
              >
                Reset
              </button>
              {copiedNotice && (
                <span className="ideal-bb-toast" role="status">
                  Hasil berhasil disalin ke papan klip.
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      <article className="ideal-bb-article">
        <p className="ideal-bb-para">
          Mengetahui <strong>kalkulator berat badan ideal</strong> membantu Anda melihat target proporsi tubuh yang terukur berdasarkan tinggi badan dan jenis kelamin. Dengan memasukkan data pada kolom yang tersedia, perhitungan langsung berjalan otomatis tanpa perlu menekan tombol hitung.
        </p>
        <p className="ideal-bb-para">
          Selain menampilkan estimasi berat badan ideal, alat ini membandingkan berat badan saat ini dengan rentang normal serta menampilkan selisih kilogram dan persentase perbedaannya. Informasi ini memudahkan Anda menyusun rencana kebugaran yang realistis dan terarah.
        </p>

        <div className="ideal-bb-visual">
          <svg
            className="ideal-bb-svg"
            viewBox="0 0 640 105"
            role="img"
            aria-label="Alur perbandingan berat badan ideal: Target Ideal, Rentang Normal, Selisih Kg, dan Persentase Perbedaan"
          >
            <rect x="12" y="18" width="146" height="40" rx="5" fill="#c8102e" />
            <text x="85" y="43" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">
              Berat Badan Ideal
            </text>
            <rect x="168" y="18" width="150" height="40" rx="5" fill="#f3f4f6" stroke="#111827" />
            <text x="243" y="43" textAnchor="middle" fill="#111827" fontSize="12" fontWeight="700">
              Rentang Normal
            </text>
            <rect x="328" y="18" width="146" height="40" rx="5" fill="#fef2f2" stroke="#c8102e" />
            <text x="401" y="43" textAnchor="middle" fill="#991b1b" fontSize="12" fontWeight="700">
              Selisih (kg)
            </text>
            <rect x="484" y="18" width="144" height="40" rx="5" fill="#f3f4f6" stroke="#111827" />
            <text x="556" y="43" textAnchor="middle" fill="#111827" fontSize="12" fontWeight="700">
              Persentase (%)
            </text>
            <text x="320" y="82" textAnchor="middle" fill="#1f2937" fontSize="12">
              Acuan dewasa — Tidak berlaku langsung untuk anak, remaja, atau kehamilan
            </text>
          </svg>
          <div className="ideal-bb-caption">
            Komponen utama perbandingan antara kondisi saat ini dan target proporsi berat badan dewasa.
          </div>
        </div>

        <h2 className="ideal-bb-h2">Cara Menghitung Berat Badan Ideal &amp; Rentang Normal</h2>
        <p className="ideal-bb-para">
          Estimasi berat badan ideal memberikan titik rujukan berdasarkan tinggi badan dan jenis kelamin dewasa. Sementara itu, rentang berat badan normal menunjukkan batas bawah hingga atas yang umum dianggap seimbang secara proporsi.
        </p>
        <p className="ideal-bb-para">
          Memahami rentang normal penting karena setiap orang memiliki struktur rangka dan massa otot yang berbeda. Berada di dalam rentang normal memberi ruang yang sehat tanpa memaksakan satu angka tunggal.
        </p>

        <h2 className="ideal-bb-h2">Memahami Selisih Berat Badan dan Persentase Perbedaan</h2>
        <p className="ideal-bb-para">
          Selisih berat badan menunjukkan berapa kilogram berat badan saat ini berada di atas atau di bawah target ideal. Angka ini membantu Anda melihat jarak yang perlu ditempuh secara konkret.
        </p>
        <p className="ideal-bb-para">
          Persentase perbedaan melengkapi informasi tersebut dengan menunjukkan proporsi selisih relatif terhadap target ideal. Dengan begitu, Anda dapat menilai perubahan secara lebih seimbang.
        </p>

        <h2 className="ideal-bb-h2">Catatan untuk Anak, Remaja &amp; Ibu Hamil</h2>
        <p className="ideal-bb-para">
          Perhitungan berat badan ideal dewasa tidak berlaku langsung untuk anak dan remaja yang masih bertumbuh. Kelompok usia tersebut memerlukan penilaian berbasis persentil usia dan jenis kelamin.
        </p>
        <p className="ideal-bb-para">
          Pada masa kehamilan, penambahan berat badan merupakan bagian alami dari perkembangan kehamilan. Konsultasikan target berat badan selama hamil dengan dokter atau tenaga kesehatan.
        </p>

        <h2 className="ideal-bb-h2">Langkah Praktis Menuju Berat Badan yang Sehat</h2>
        <p className="ideal-bb-para">
          Perubahan berat badan yang sehat sebaiknya dilakukan secara bertahap melalui pola makan bergizi seimbang dan aktivitas fisik teratur. Hindari metode ekstrem yang sulit dipertahankan dalam jangka panjang.
        </p>
        <p className="ideal-bb-para">
          Jaga kualitas tidur, minum air yang cukup, dan pantau perkembangan secara berkala. Jika memiliki kondisi kesehatan khusus, minta saran profesional medis sebelum mengubah pola makan secara signifikan.
        </p>

        <div className="ideal-bb-links-box">
          <div className="maintenance-1">
            <p>Kalkulator terkait lainnya di situs ini:</p>
            <p dangerouslySetInnerHTML={{ __html: relatedLinksHtml }} />
          </div>
        </div>
      </article>

      <section className="ideal-bb-faq-section" aria-label="FAQ Kalkulator Berat Badan Ideal">
        <h2 className="ideal-bb-h2">Pertanyaan yang Sering Diajukan (FAQ)</h2>
        {idealBodyWeightFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          const panelId = `ideal-bb-faq-panel-${idx}`;
          return (
            <div key={item.question} className="ideal-bb-faq-item">
              <h3 className="ideal-bb-faq-heading">
                <button
                  type="button"
                  className="ideal-bb-faq-btn"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "-" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div id={panelId} className="ideal-bb-faq-answer">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </section>
  );
}