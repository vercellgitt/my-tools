"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { bmiCalculatorWomenFaqs } from "./faq";
import "./style.css";

interface BmiWomenResult {
  nilaiBmi: string;
  kategoriBmi: string;
  statusBeratBadan: string;
  beratBadanIdeal: string;
  rentangBeratBadanNormal: string;
  rasioPinggangKeTinggi: string;
  kebutuhanKaloriHarian: string;
  selisihBeratBadan: string;
  rekomendasiKesehatan: string;
}

const ACTIVITY_MULTIPLIERS: Record<string, { label: string; factor: number }> = {
  sedentary: { label: "Jarang berolahraga (aktivitas ringan)", factor: 1.2 },
  light: { label: "Olahraga ringan (1-3 hari/minggu)", factor: 1.375 },
  moderate: { label: "Olahraga sedang (3-5 hari/minggu)", factor: 1.55 },
  active: { label: "Aktif berat / olahraga rutin (6-7 hari/minggu)", factor: 1.725 },
};

export default function BmiCalculatorWomenTool() {
  const [ageInput, setAgeInput] = useState<string>("");
  const [weightInput, setWeightInput] = useState<string>("");
  const [heightInput, setHeightInput] = useState<string>("");
  const [waistInput, setWaistInput] = useState<string>("");
  const [activityLevel, setActivityLevel] = useState<string>("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [copiedNotice, setCopiedNotice] = useState<boolean>(false);

  const ageNum = Number(ageInput);
  const weightNum = Number(weightInput);
  const heightNum = Number(heightInput);
  const waistNum = Number(waistInput);

  const ageError =
    ageInput.trim() !== "" && (!Number.isFinite(ageNum) || ageNum < 1 || ageNum > 120)
      ? "Masukkan usia valid antara 1 hingga 120 tahun."
      : "";

  const weightError =
    weightInput.trim() !== "" && (!Number.isFinite(weightNum) || weightNum < 10 || weightNum > 400)
      ? "Masukkan berat badan valid antara 10 hingga 400 kg."
      : "";

  const heightError =
    heightInput.trim() !== "" && (!Number.isFinite(heightNum) || heightNum < 50 || heightNum > 260)
      ? "Masukkan tinggi badan valid antara 50 hingga 260 cm."
      : "";

  const waistError =
    waistInput.trim() !== "" && (!Number.isFinite(waistNum) || waistNum < 30 || waistNum > 220)
      ? "Masukkan lingkar pinggang valid antara 30 hingga 220 cm."
      : "";

  const isCompleteValid =
    ageInput.trim() !== "" &&
    !ageError &&
    weightInput.trim() !== "" &&
    !weightError &&
    heightInput.trim() !== "" &&
    !heightError &&
    waistInput.trim() !== "" &&
    !waistError &&
    Boolean(ACTIVITY_MULTIPLIERS[activityLevel]);

  const result = useMemo<BmiWomenResult | null>(() => {
    if (!isCompleteValid) return null;

    const heightMeters = heightNum / 100;
    const bmiValue = weightNum / (heightMeters * heightMeters);
    const roundedBmi = bmiValue.toFixed(1);

    const minNormalKg = (18.5 * heightMeters * heightMeters).toFixed(1);
    const maxNormalKg = (24.9 * heightMeters * heightMeters).toFixed(1);

    const idealKgRaw = Math.max(38, 45.5 + 0.9 * (heightNum - 152.4));
    const idealKg = idealKgRaw.toFixed(1);

    const whtr = waistNum / heightNum;
    const whtrFormatted = `${whtr.toFixed(2)} (${whtr > 0.5 ? "Perlu perhatian lingkar pinggang" : "Proporsional umum"})`;

    const bmrFemale = 10 * weightNum + 6.25 * heightNum - 5 * ageNum - 161;
    const tdee = Math.max(1100, Math.round(bmrFemale * ACTIVITY_MULTIPLIERS[activityLevel].factor));

    const diffRaw = Number((weightNum - idealKgRaw).toFixed(1));
    const diffText =
      diffRaw > 0
        ? `+${diffRaw.toFixed(1)} kg di atas berat badan ideal`
        : diffRaw < 0
        ? `${Math.abs(diffRaw).toFixed(1)} kg di bawah berat badan ideal`
        : "0.0 kg (sesuai berat badan ideal)";

    let kategori = "";
    let status = "";
    let rekomendasi = "";

    if (bmiValue < 18.5) {
      kategori = "Berat Badan Kurang (Underweight)";
      status = "Di bawah rentang normal";
      rekomendasi =
        "Tingkatkan asupan nutrisi padat gizi dan energi secara bertahap, sertakan latihan penguatan otot ringan, dan jaga kualitas tidur.";
    } else if (bmiValue < 25) {
      kategori = "Normal (Ideal / Sehat)";
      status = "Dalam rentang normal";
      rekomendasi =
        "Pertahankan pola makan seimbang, cukup konsumsi serat dan protein, serta jaga aktivitas fisik rutin sesuai kebutuhan harian.";
    } else if (bmiValue < 30) {
      kategori = "Kelebihan Berat Badan (Overweight)";
      status = "Di atas rentang normal";
      rekomendasi =
        "Fokus pada defisit kalori moderat, perbanyak sayuran dan buah, batasi gula tambahan, dan tingkatkan jalan cepat atau olahraga aerobik.";
    } else {
      kategori = "Obesitas (Obesity)";
      status = "Signifikan di atas rentang normal";
      rekomendasi =
        "Lakukan penyesuaian pola makan dan aktivitas fisik secara bertahap; konsultasikan dengan dokter atau ahli gizi untuk pendampingan aman.";
    }

    const ageNote =
      ageNum < 18
        ? " Catatan: penilaian anak dan remaja di bawah 18 tahun menggunakan persentil usia, bukan kategori dewasa."
        : "";

    return {
      nilaiBmi: `${roundedBmi} kg/m²`,
      kategoriBmi: kategori,
      statusBeratBadan: status,
      beratBadanIdeal: `${idealKg} kg`,
      rentangBeratBadanNormal: `${minNormalKg} kg - ${maxNormalKg} kg`,
      rasioPinggangKeTinggi: whtrFormatted,
      kebutuhanKaloriHarian: `~${tdee.toLocaleString("id-ID")} kkal / hari`,
      selisihBeratBadan: diffText,
      rekomendasiKesehatan: `${rekomendasi}${ageNote}`,
    };
  }, [isCompleteValid, ageNum, weightNum, heightNum, waistNum, activityLevel]);

  const handleCopyResult = async () => {
    if (!result) return;
    const text = [
      `Nilai BMI: ${result.nilaiBmi}`,
      `Kategori BMI: ${result.kategoriBmi}`,
      `Status Berat Badan: ${result.statusBeratBadan}`,
      `Berat Badan Ideal: ${result.beratBadanIdeal}`,
      `Rentang Berat Badan Normal: ${result.rentangBeratBadanNormal}`,
      `Rasio Pinggang terhadap Tinggi: ${result.rasioPinggangKeTinggi}`,
      `Kebutuhan Kalori Harian: ${result.kebutuhanKaloriHarian}`,
      `Selisih Berat Badan: ${result.selisihBeratBadan}`,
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
    setAgeInput("");
    setWeightInput("");
    setHeightInput("");
    setWaistInput("");
    setActivityLevel("");
    setCopiedNotice(false);
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  const relatedLinksHtml = DOMPurify.sanitize(
    `<a href="/id/kalkulator-bmi">Kalkulator BMI Online – Cek &amp; Hitung Indeks Massa Tubuh</a><a href="/id/kalkulator-berat-badan-ideal">Kalkulator Berat Badan Ideal &amp; Persentase Perbedaan</a>`
  );

  return (
    <section className="bmi-wanita-wrapper" aria-label="Cara Hitung BMI Wanita">
      <header className="bmi-wanita-header">
        <h1 className="bmi-wanita-title">
          Cara Hitung BMI Wanita – Kalkulator Indeks Massa Tubuh &amp; Kalori
        </h1>
        <p className="bmi-wanita-subtitle">
          Hitung otomatis BMI wanita, rasio pinggang terhadap tinggi, serta estimasi kebutuhan kalori harian dengan cepat dan gratis.
        </p>
      </header>

      <div className="bmi-wanita-panel">
        <div className="bmi-wanita-grid">
          <div className="bmi-wanita-field">
            <label htmlFor="wanita-age" className="bmi-wanita-label">
              Usia (Age - tahun)
            </label>
            <input
              id="wanita-age"
              type="number"
              inputMode="numeric"
              min={1}
              max={120}
              placeholder="Contoh: 26"
              className="bmi-wanita-input"
              value={ageInput}
              onChange={(e) => setAgeInput(e.target.value)}
            />
            {ageError && (
              <span className="bmi-wanita-error" role="alert">
                {ageError}
              </span>
            )}
          </div>

          <div className="bmi-wanita-field">
            <label htmlFor="wanita-weight" className="bmi-wanita-label">
              Berat Badan (kg)
            </label>
            <input
              id="wanita-weight"
              type="number"
              inputMode="decimal"
              min={10}
              max={400}
              step="0.1"
              placeholder="Contoh: 55"
              className="bmi-wanita-input"
              value={weightInput}
              onChange={(e) => setWeightInput(e.target.value)}
            />
            {weightError && (
              <span className="bmi-wanita-error" role="alert">
                {weightError}
              </span>
            )}
          </div>

          <div className="bmi-wanita-field">
            <label htmlFor="wanita-height" className="bmi-wanita-label">
              Tinggi Badan (cm)
            </label>
            <input
              id="wanita-height"
              type="number"
              inputMode="decimal"
              min={50}
              max={260}
              step="0.1"
              placeholder="Contoh: 160"
              className="bmi-wanita-input"
              value={heightInput}
              onChange={(e) => setHeightInput(e.target.value)}
            />
            {heightError && (
              <span className="bmi-wanita-error" role="alert">
                {heightError}
              </span>
            )}
          </div>

          <div className="bmi-wanita-field">
            <label htmlFor="wanita-waist" className="bmi-wanita-label">
              Lingkar Pinggang (cm)
            </label>
            <input
              id="wanita-waist"
              type="number"
              inputMode="decimal"
              min={30}
              max={220}
              step="0.1"
              placeholder="Contoh: 70"
              className="bmi-wanita-input"
              value={waistInput}
              onChange={(e) => setWaistInput(e.target.value)}
            />
            {waistError && (
              <span className="bmi-wanita-error" role="alert">
                {waistError}
              </span>
            )}
          </div>

          <div className="bmi-wanita-field bmi-wanita-field--full">
            <label htmlFor="wanita-activity" className="bmi-wanita-label">
              Tingkat Aktivitas (Activity Level)
            </label>
            <select
              id="wanita-activity"
              className="bmi-wanita-select"
              value={activityLevel}
              onChange={(e) => setActivityLevel(e.target.value)}
            >
              <option value="">Pilih tingkat aktivitas harian</option>
              <option value="sedentary">Jarang berolahraga (aktivitas ringan)</option>
              <option value="light">Olahraga ringan (1-3 hari/minggu)</option>
              <option value="moderate">Olahraga sedang (3-5 hari/minggu)</option>
              <option value="active">Aktif berat / olahraga rutin (6-7 hari/minggu)</option>
            </select>
          </div>
        </div>

        <div className="bmi-wanita-notice" role="note">
          <strong>Peringatan penting:</strong> Klasifikasi BMI umum berlaku untuk wanita dewasa. Hasil BMI standar tidak berlaku langsung untuk anak dan remaja (persentil usia) maupun ibu hamil.
        </div>

        {result && (
          <div className="bmi-wanita-results" aria-live="polite">
            <h2 className="bmi-wanita-results-title">Hasil Perhitungan BMI Wanita</h2>
            <div className="bmi-wanita-outputs">
              <div className="bmi-wanita-output-card">
                <span className="bmi-wanita-output-label">Nilai BMI</span>
                <p className="bmi-wanita-output-value">{result.nilaiBmi}</p>
              </div>
              <div className="bmi-wanita-output-card">
                <span className="bmi-wanita-output-label">Kategori BMI</span>
                <p className="bmi-wanita-output-value">{result.kategoriBmi}</p>
              </div>
              <div className="bmi-wanita-output-card">
                <span className="bmi-wanita-output-label">Status Berat Badan</span>
                <p className="bmi-wanita-output-value">{result.statusBeratBadan}</p>
              </div>
              <div className="bmi-wanita-output-card">
                <span className="bmi-wanita-output-label">Berat Badan Ideal</span>
                <p className="bmi-wanita-output-value">{result.beratBadanIdeal}</p>
              </div>
              <div className="bmi-wanita-output-card">
                <span className="bmi-wanita-output-label">Rentang Berat Badan Normal</span>
                <p className="bmi-wanita-output-value">{result.rentangBeratBadanNormal}</p>
              </div>
              <div className="bmi-wanita-output-card">
                <span className="bmi-wanita-output-label">Rasio Pinggang terhadap Tinggi</span>
                <p className="bmi-wanita-output-value">{result.rasioPinggangKeTinggi}</p>
              </div>
              <div className="bmi-wanita-output-card">
                <span className="bmi-wanita-output-label">Kebutuhan Kalori Harian</span>
                <p className="bmi-wanita-output-value">{result.kebutuhanKaloriHarian}</p>
              </div>
              <div className="bmi-wanita-output-card">
                <span className="bmi-wanita-output-label">Selisih Berat Badan</span>
                <p className="bmi-wanita-output-value">{result.selisihBeratBadan}</p>
              </div>
              <div className="bmi-wanita-output-card bmi-wanita-output-card--full">
                <span className="bmi-wanita-output-label">Rekomendasi Kesehatan</span>
                <p className="bmi-wanita-output-value">{result.rekomendasiKesehatan}</p>
              </div>
            </div>

            <div className="bmi-wanita-actions">
              <button
                type="button"
                onClick={handleCopyResult}
                className="bmi-wanita-btn-copy"
              >
                Copy Result
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="bmi-wanita-btn-reset"
              >
                Reset
              </button>
              {copiedNotice && (
                <span className="bmi-wanita-toast" role="status">
                  Hasil berhasil disalin ke papan klip.
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      <article className="bmi-wanita-article">
        <p className="bmi-wanita-para">
          Memahami <strong>cara hitung bmi wanita</strong> secara menyeluruh membantu perempuan memantau keseimbangan fisik dengan lebih tepat. Selain menghitung indeks massa tubuh dari berat dan tinggi badan, alat ini juga membaca lingkar pinggang dan tingkat aktivitas untuk memberikan informasi yang lebih relevan.
        </p>
        <p className="bmi-wanita-para">
          Dengan memasukkan data pada formulir di atas, Anda akan langsung memperoleh nilai BMI, kategori BMI, status berat badan, serta estimasi kebutuhan kalori harian secara otomatis. Seluruh proses berjalan cepat di peramban tanpa memerlukan klik tombol hitung terpisah.
        </p>

        <div className="bmi-wanita-visual">
          <svg
            className="bmi-wanita-svg"
            viewBox="0 0 640 105"
            role="img"
            aria-label="Ringkasan indikator evaluasi tubuh wanita: BMI, Rasio Pinggang terhadap Tinggi, dan Kebutuhan Kalori Harian"
          >
            <rect x="12" y="18" width="196" height="40" rx="5" fill="#fef2f2" stroke="#991b1b" />
            <text x="110" y="43" textAnchor="middle" fill="#991b1b" fontSize="13" fontWeight="700">
              1. Nilai &amp; Kategori BMI
            </text>
            <rect x="222" y="18" width="196" height="40" rx="5" fill="#f3f4f6" stroke="#374151" />
            <text x="320" y="43" textAnchor="middle" fill="#111827" fontSize="13" fontWeight="700">
              2. Rasio Pinggang / Tinggi
            </text>
            <rect x="432" y="18" width="196" height="40" rx="5" fill="#fef2f2" stroke="#991b1b" />
            <text x="530" y="43" textAnchor="middle" fill="#991b1b" fontSize="13" fontWeight="700">
              3. Kalori Harian (TDEE)
            </text>
            <text x="320" y="82" textAnchor="middle" fill="#1f2937" fontSize="12">
              Evaluasi dewasa — Tidak berlaku langsung untuk anak, remaja, atau kehamilan
            </text>
          </svg>
          <div className="bmi-wanita-caption">
            Tiga komponen utama evaluasi proporsi dan kebutuhan energi harian pada kalkulator wanita.
          </div>
        </div>

        <h2 className="bmi-wanita-h2">Mengapa Cara Hitung BMI Wanita Memperhitungkan Lingkar Pinggang?</h2>
        <p className="bmi-wanita-para">
          Indeks massa tubuh memberi gambaran umum perbandingan berat terhadap tinggi badan, namun tidak menunjukkan letak penyimpanan lemak. Menambahkan ukuran lingkar pinggang menghasilkan rasio pinggang terhadap tinggi yang membantu menilai proporsi area tengah tubuh secara lebih informatif.
        </p>
        <p className="bmi-wanita-para">
          Bagi wanita dewasa, kombinasi informasi BMI dan rasio pinggang terhadap tinggi memberi sudut pandang yang lebih matang saat mengevaluasi kebugaran. Keduanya saling melengkapi agar target perubahan gaya hidup lebih terarah.
        </p>

        <h2 className="bmi-wanita-h2">Menghubungkan Tingkat Aktivitas dengan Kebutuhan Kalori Harian</h2>
        <p className="bmi-wanita-para">
          Setiap wanita memiliki pengeluaran energi harian yang berbeda tergantung usia, ukuran tubuh, dan rutinitas gerak. Tingkat aktivitas yang Anda pilih akan menyesuaikan estimasi kebutuhan kalori harian sehingga lebih sesuai dengan keseharian Anda.
        </p>
        <p className="bmi-wanita-para">
          Informasi kalori ini bermanfaat untuk membantu mengatur porsi makan harian secara sadar. Mengatur keseimbangan asupan energi dan aktivitas fisik jauh lebih efektif daripada membatasi makan secara drastis.
        </p>

        <h2 className="bmi-wanita-h2">Perbedaan Acuan untuk Kehamilan, Anak &amp; Remaja</h2>
        <p className="bmi-wanita-para">
          Perlu diingat bahwa perhitungan BMI dewasa tidak berlaku langsung selama masa kehamilan. Pada kehamilan, kenaikan berat badan dan perubahan ukuran tubuh merupakan proses alami yang mendukung kesehatan ibu dan janin.
        </p>
        <p className="bmi-wanita-para">
          Anak dan remaja perempuan juga membutuhkan standar penilaian berbasis persentil usia karena tubuh mereka masih berkembang. Gunakan hasil kalkulator ini khusus sebagai informasi edukatif bagi wanita dewasa.
        </p>

        <h2 className="bmi-wanita-h2">Strategi Praktis Memantau Berat Badan Ideal &amp; Selisihnya</h2>
        <p className="bmi-wanita-para">
          Melihat berat badan ideal bersama rentang berat badan normal dan selisih berat badan membantu Anda menetapkan langkah yang realistis. Perubahan bertahap setiap minggu lebih mudah dipertahankan dalam jangka panjang.
        </p>
        <p className="bmi-wanita-para">
          Padukan kebiasaan makan bergizi, aktivitas fisik teratur, tidur cukup, dan hidrasi harian. Jika memiliki kondisi medis tertentu, diskusikan hasilnya bersama dokter atau ahli gizi.
        </p>

        <div className="bmi-wanita-links-box">
          <div className="maintenance-1">
            <p>Kalkulator terkait lainnya di situs ini:</p>
            <p dangerouslySetInnerHTML={{ __html: relatedLinksHtml }} />
          </div>
        </div>
      </article>

      <section className="bmi-wanita-faq-section" aria-label="FAQ Cara Hitung BMI Wanita">
        <h2 className="bmi-wanita-h2">Pertanyaan yang Sering Diajukan (FAQ)</h2>
        {bmiCalculatorWomenFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          const panelId = `bmi-wanita-faq-panel-${idx}`;
          return (
            <div key={item.question} className="bmi-wanita-faq-item">
              <h3 className="bmi-wanita-faq-heading">
                <button
                  type="button"
                  className="bmi-wanita-faq-btn"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "-" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div id={panelId} className="bmi-wanita-faq-answer">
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