"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { bmiCalculatorFaqs } from "./faq";
import "./style.css";

interface BmiCalculationResult {
  nilaiBmi: string;
  kategoriBmi: string;
  statusBeratBadan: string;
  beratBadanIdeal: string;
  rentangBeratBadanNormal: string;
  selisihBeratBadan: string;
  skalaBmi: string;
  rekomendasiKesehatan: string;
}

export default function BmiCalculatorTool() {
  const [gender, setGender] = useState<string>("");
  const [ageInput, setAgeInput] = useState<string>("");
  const [weightInput, setWeightInput] = useState<string>("");
  const [heightInput, setHeightInput] = useState<string>("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [copiedNotice, setCopiedNotice] = useState<boolean>(false);

  const ageNum = Number(ageInput);
  const weightNum = Number(weightInput);
  const heightNum = Number(heightInput);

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

  const isCompleteValid =
    (gender === "male" || gender === "female") &&
    ageInput.trim() !== "" &&
    !ageError &&
    weightInput.trim() !== "" &&
    !weightError &&
    heightInput.trim() !== "" &&
    !heightError;

  const result = useMemo<BmiCalculationResult | null>(() => {
    if (!isCompleteValid) return null;

    const heightMeters = heightNum / 100;
    const bmiValue = weightNum / (heightMeters * heightMeters);
    const roundedBmi = bmiValue.toFixed(1);

    const minNormalKg = (18.5 * heightMeters * heightMeters).toFixed(1);
    const maxNormalKg = (24.9 * heightMeters * heightMeters).toFixed(1);

    const idealKgRaw =
      gender === "male"
        ? Math.max(40, 50 + 0.9 * (heightNum - 152.4))
        : Math.max(38, 45.5 + 0.9 * (heightNum - 152.4));
    const idealKg = idealKgRaw.toFixed(1);

    const diffRaw = Number((weightNum - idealKgRaw).toFixed(1));
    const diffText =
      diffRaw > 0
        ? `+${diffRaw.toFixed(1)} kg di atas berat badan ideal`
        : diffRaw < 0
        ? `${Math.abs(diffRaw).toFixed(1)} kg di bawah berat badan ideal`
        : "0.0 kg (sesuai berat badan ideal)";

    let kategori = "";
    let status = "";
    let skala = "";
    let rekomendasi = "";

    if (bmiValue < 18.5) {
      kategori = "Berat Badan Kurang (Underweight)";
      status = "Di bawah rentang normal";
      skala = "Skala < 18,5 (Zona Rendah)";
      rekomendasi =
        "Tingkatkan asupan kalori bergizi seimbang secara bertahap dengan sumber protein, lemak sehat, karbohidrat kompleks, serta latihan kekuatan.";
    } else if (bmiValue < 25) {
      kategori = "Normal (Ideal / Sehat)";
      status = "Dalam rentang normal";
      skala = "Skala 18,5 - 24,9 (Zona Seimbang)";
      rekomendasi =
        "Pertahankan pola makan seimbang, cukup minum air putih, tidur 7-8 jam per malam, dan lakukan aktivitas fisik rutin minimal 150 menit per minggu.";
    } else if (bmiValue < 30) {
      kategori = "Kelebihan Berat Badan (Overweight)";
      status = "Di atas rentang normal";
      skala = "Skala 25,0 - 29,9 (Zona Waspada)";
      rekomendasi =
        "Terapkan defisit kalori ringan yang berkelanjutan, perbanyak serat sayur dan buah, batasi gula tambahan, dan tingkatkan jalan kaki atau olahraga aerobik.";
    } else {
      kategori = "Obesitas (Obesity)";
      status = "Signifikan di atas rentang normal";
      skala = "Skala >= 30,0 (Zona Perhatian Tinggi)";
      rekomendasi =
        "Susun rencana perubahan gaya hidup bertahap bersama tenaga kesehatan atau ahli gizi, fokus pada porsi makan terkontrol dan aktivitas fisik aman.";
    }

    const ageNote =
      ageNum < 18
        ? " Catatan usia: untuk anak dan remaja di bawah 18 tahun, penilaian klinis menggunakan grafik persentil usia/jenis kelamin."
        : "";

    return {
      nilaiBmi: `${roundedBmi} kg/m²`,
      kategoriBmi: kategori,
      statusBeratBadan: status,
      beratBadanIdeal: `${idealKg} kg`,
      rentangBeratBadanNormal: `${minNormalKg} kg - ${maxNormalKg} kg`,
      selisihBeratBadan: diffText,
      skalaBmi: skala,
      rekomendasiKesehatan: `${rekomendasi}${ageNote}`,
    };
  }, [isCompleteValid, gender, ageNum, weightNum, heightNum]);

  const handleCopyResult = async () => {
    if (!result) return;
    const summary = [
      `Nilai BMI: ${result.nilaiBmi}`,
      `Kategori BMI: ${result.kategoriBmi}`,
      `Status Berat Badan: ${result.statusBeratBadan}`,
      `Berat Badan Ideal: ${result.beratBadanIdeal}`,
      `Rentang Berat Badan Normal: ${result.rentangBeratBadanNormal}`,
      `Selisih Berat Badan: ${result.selisihBeratBadan}`,
      `Skala BMI: ${result.skalaBmi}`,
      `Rekomendasi Kesehatan: ${result.rekomendasiKesehatan}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summary);
    } finally {
      setCopiedNotice(true);
      window.setTimeout(() => setCopiedNotice(false), 2000);
    }
  };

  const handleReset = () => {
    setGender("");
    setAgeInput("");
    setWeightInput("");
    setHeightInput("");
    setCopiedNotice(false);
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  const relatedLinksHtml = DOMPurify.sanitize(
    `<a href="/id/cara-hitung-bmi-wanita">Cara Hitung BMI Wanita &amp; Kebutuhan Kalori Harian</a><a href="/id/kalkulator-berat-badan-ideal">Kalkulator Berat Badan Ideal &amp; Persentase Perbedaan</a>`
  );

  return (
    <section className="bmi-calc-wrapper" aria-label="Kalkulator BMI Online">
      <header className="bmi-calc-header">
        <h1 className="bmi-calc-title">
          Kalkulator BMI Online – Cek &amp; Hitung Indeks Massa Tubuh Otomatis
        </h1>
        <p className="bmi-calc-subtitle">
          Layanan hitung bmi online gratis, cepat, dan akurat untuk mengevaluasi proporsi tubuh berdasarkan data yang Anda masukkan.
        </p>
      </header>

      <div className="bmi-calc-panel">
        <div className="bmi-calc-grid">
          <div className="bmi-calc-field">
            <label htmlFor="bmi-gender" className="bmi-calc-label">
              Jenis Kelamin (Gender)
            </label>
            <select
              id="bmi-gender"
              className="bmi-calc-select"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            >
              <option value="">Pilih jenis kelamin</option>
              <option value="male">Laki-laki</option>
              <option value="female">Perempuan</option>
            </select>
          </div>

          <div className="bmi-calc-field">
            <label htmlFor="bmi-age" className="bmi-calc-label">
              Usia (Age - tahun)
            </label>
            <input
              id="bmi-age"
              type="number"
              inputMode="numeric"
              min={1}
              max={120}
              placeholder="Contoh: 28"
              className="bmi-calc-input"
              value={ageInput}
              onChange={(e) => setAgeInput(e.target.value)}
              aria-describedby={ageError ? "bmi-age-err" : undefined}
            />
            {ageError && (
              <span id="bmi-age-err" className="bmi-calc-error" role="alert">
                {ageError}
              </span>
            )}
          </div>

          <div className="bmi-calc-field">
            <label htmlFor="bmi-weight" className="bmi-calc-label">
              Berat Badan (kg)
            </label>
            <input
              id="bmi-weight"
              type="number"
              inputMode="decimal"
              min={10}
              max={400}
              step="0.1"
              placeholder="Contoh: 65"
              className="bmi-calc-input"
              value={weightInput}
              onChange={(e) => setWeightInput(e.target.value)}
              aria-describedby={weightError ? "bmi-weight-err" : undefined}
            />
            {weightError && (
              <span id="bmi-weight-err" className="bmi-calc-error" role="alert">
                {weightError}
              </span>
            )}
          </div>

          <div className="bmi-calc-field">
            <label htmlFor="bmi-height" className="bmi-calc-label">
              Tinggi Badan (cm)
            </label>
            <input
              id="bmi-height"
              type="number"
              inputMode="decimal"
              min={50}
              max={260}
              step="0.1"
              placeholder="Contoh: 170"
              className="bmi-calc-input"
              value={heightInput}
              onChange={(e) => setHeightInput(e.target.value)}
              aria-describedby={heightError ? "bmi-height-err" : undefined}
            />
            {heightError && (
              <span id="bmi-height-err" className="bmi-calc-error" role="alert">
                {heightError}
              </span>
            )}
          </div>
        </div>

        <div className="bmi-calc-notice" role="note">
          <strong>Peringatan penting:</strong> Klasifikasi BMI umum ditujukan untuk orang dewasa. Hasil BMI standar tidak berlaku langsung untuk anak dan remaja (yang memerlukan penilaian persentil usia) maupun ibu hamil.
        </div>

        {result && (
          <div className="bmi-calc-results" aria-live="polite">
            <h2 className="bmi-calc-results-title">Hasil Perhitungan Otomatis</h2>
            <div className="bmi-calc-outputs">
              <div className="bmi-calc-output-card">
                <span className="bmi-calc-output-label">Nilai BMI</span>
                <p className="bmi-calc-output-value">{result.nilaiBmi}</p>
              </div>
              <div className="bmi-calc-output-card">
                <span className="bmi-calc-output-label">Kategori BMI</span>
                <p className="bmi-calc-output-value">{result.kategoriBmi}</p>
              </div>
              <div className="bmi-calc-output-card">
                <span className="bmi-calc-output-label">Status Berat Badan</span>
                <p className="bmi-calc-output-value">{result.statusBeratBadan}</p>
              </div>
              <div className="bmi-calc-output-card">
                <span className="bmi-calc-output-label">Berat Badan Ideal</span>
                <p className="bmi-calc-output-value">{result.beratBadanIdeal}</p>
              </div>
              <div className="bmi-calc-output-card">
                <span className="bmi-calc-output-label">Rentang Berat Badan Normal</span>
                <p className="bmi-calc-output-value">{result.rentangBeratBadanNormal}</p>
              </div>
              <div className="bmi-calc-output-card">
                <span className="bmi-calc-output-label">Selisih Berat Badan</span>
                <p className="bmi-calc-output-value">{result.selisihBeratBadan}</p>
              </div>
              <div className="bmi-calc-output-card bmi-calc-output-card--full">
                <span className="bmi-calc-output-label">Skala BMI</span>
                <p className="bmi-calc-output-value">{result.skalaBmi}</p>
              </div>
              <div className="bmi-calc-output-card bmi-calc-output-card--full">
                <span className="bmi-calc-output-label">Rekomendasi Kesehatan</span>
                <p className="bmi-calc-output-value">{result.rekomendasiKesehatan}</p>
              </div>
            </div>

            <div className="bmi-calc-actions">
              <button
                type="button"
                onClick={handleCopyResult}
                className="bmi-calc-btn-copy"
              >
                Copy Result
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="bmi-calc-btn-reset"
              >
                Reset
              </button>
              {copiedNotice && (
                <span className="bmi-calc-toast" role="status">
                  Hasil berhasil disalin ke papan klip.
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      <article className="bmi-calc-article">
        <p className="bmi-calc-para">
          Menggunakan <strong>kalkulator bmi</strong> dan fitur <strong>hitung bmi</strong> secara rutin membantu Anda memahami posisi proporsi tubuh dengan cepat. Melalui layanan <strong>test bmi</strong> dan <strong>cek bmi</strong> ini, Anda cukup mengisi data dasar tanpa perlu menekan tombol proses karena perhitungan berjalan otomatis saat input lengkap.
        </p>
        <p className="bmi-calc-para">
          Banyak pengguna mencari <strong>bmi cek</strong>, <strong>bmi skala</strong>, serta <strong>kalkulator bmi online</strong> untuk memantau perubahan fisik dari waktu ke waktu. Sebagai bagian dari <strong>bmi calculator indonesia</strong> dan <strong>bmi kalkulator indonesia</strong>, halaman ini membantu Anda melakukan <strong>cek indeks massa tubuh</strong> dan <strong>hitung bmi online</strong> dengan satuan metrik yang familiar.
        </p>

        <div className="bmi-calc-visual">
          <svg
            className="bmi-calc-svg"
            viewBox="0 0 640 110"
            role="img"
            aria-label="Diagram skala BMI umum untuk orang dewasa: Kurang dari 18,5, Normal 18,5 hingga 24,9, Kelebihan Berat Badan 25,0 hingga 29,9, dan Obesitas 30 ke atas"
          >
            <rect x="10" y="20" width="150" height="36" rx="4" fill="#e5e7eb" />
            <text x="85" y="43" textAnchor="middle" fill="#111827" fontSize="13" fontWeight="700">
              &lt; 18,5 Kurang
            </text>
            <rect x="166" y="20" width="160" height="36" rx="4" fill="#d1fae5" />
            <text x="246" y="43" textAnchor="middle" fill="#065f46" fontSize="13" fontWeight="700">
              18,5 - 24,9 Normal
            </text>
            <rect x="332" y="20" width="150" height="36" rx="4" fill="#fef3c7" />
            <text x="407" y="43" textAnchor="middle" fill="#92400e" fontSize="13" fontWeight="700">
              25,0 - 29,9 Lebih
            </text>
            <rect x="488" y="20" width="142" height="36" rx="4" fill="#fee2e2" />
            <text x="559" y="43" textAnchor="middle" fill="#991b1b" fontSize="13" fontWeight="700">
              &gt;= 30,0 Obesitas
            </text>
            <text x="320" y="84" textAnchor="middle" fill="#1f2937" fontSize="12">
              Acuan umum dewasa (kg/m²) — Tidak berlaku langsung untuk anak, remaja, atau ibu hamil
            </text>
          </svg>
          <div className="bmi-calc-caption">
            Gambaran zona kategori BMI dewasa berdasarkan rasio berat badan terhadap tinggi badan.
          </div>
        </div>

        <h2 className="bmi-calc-h2">Cara Kerja Kalkulator BMI &amp; Cek Indeks Massa Tubuh</h2>
        <p className="bmi-calc-para">
          Prinsip dasar di balik kalkulator bmi adalah membandingkan berat badan dalam kilogram dengan kuadrat tinggi badan dalam meter. Dengan cek indeks massa tubuh yang terstruktur, Anda dapat melihat apakah rasio fisik berada pada rentang yang seimbang atau memerlukan penyesuaian kebiasaan harian.
        </p>
        <p className="bmi-calc-para">
          Saat Anda menjalankan hitung bmi online pada kalkulator bmi online ini, sistem langsung menampilkan nilai numerik sekaligus menguraikannya ke dalam kategori BMI, status berat badan, dan skala BMI agar mudah dipahami tanpa istilah medis yang membingungkan.
        </p>

        <h2 className="bmi-calc-h2">Membaca Rentang Berat Badan Normal, Ideal &amp; Selisihnya</h2>
        <p className="bmi-calc-para">
          Selain angka utama, mengetahui rentang berat badan normal memberi batas atas dan bawah yang realistis sesuai tinggi badan Anda. Pada bmi calculator indonesia ini, informasi tersebut dipadukan dengan estimasi berat badan ideal serta selisih berat badan aktual.
        </p>
        <p className="bmi-calc-para">
          Jika Anda rutin melakukan cek bmi dan test bmi setiap beberapa minggu, selisih berat badan akan menunjukkan progres yang terukur. Pendekatan ini lebih objektif daripada sekadar menebak penampilan tanpa data tinggi dan berat badan yang konsisten.
        </p>

        <h2 className="bmi-calc-h2">Batasan Klinis BMI: Anak, Remaja &amp; Kehamilan</h2>
        <p className="bmi-calc-para">
          Penting untuk memahami bahwa bmi cek dengan kategori tetap berlaku untuk populasi dewasa. Anak dan remaja mengalami pertumbuhan pesat sehingga memerlukan evaluasi persentil berdasarkan usia dan jenis kelamin, bukan ambang batas dewasa tunggal.
        </p>
        <p className="bmi-calc-para">
          Demikian pula pada ibu hamil, kenaikan berat badan merupakan bagian fisiologis kehamilan yang mendukung perkembangan janin. Oleh karena itu, hasil bmi kalkulator indonesia ini sebaiknya digunakan sebagai referensi awal dan dikonsultasikan dengan dokter atau bidan bila diperlukan.
        </p>

        <h2 className="bmi-calc-h2">Tips Menjaga Kebugaran Berdasarkan Skala BMI</h2>
        <p className="bmi-calc-para">
          Memahami bmi skala membantu Anda menyusun langkah yang sesuai dengan kondisi saat ini. Jika hasil hitung bmi berada di zona normal, pertahankan variasi menu bergizi seimbang, cukup tidur, hidrasi yang baik, dan aktivitas fisik rutin.
        </p>
        <p className="bmi-calc-para">
          Bila hasil test bmi menunjukkan kelebihan atau kekurangan berat badan, lakukan perubahan secara bertahap dan konsisten. Perubahan kecil yang dijalankan setiap hari jauh lebih aman dan tahan lama dibandingkan diet ekstrem jangka pendek.
        </p>

        <div className="bmi-calc-links-box">
          <div className="maintenance-1">
            <p>Kalkulator terkait lainnya di situs ini:</p>
            <p dangerouslySetInnerHTML={{ __html: relatedLinksHtml }} />
          </div>
        </div>
      </article>

      <section className="bmi-calc-faq-section" aria-label="Pertanyaan yang Sering Diajukan (FAQ)">
        <h2 className="bmi-calc-h2">Pertanyaan yang Sering Diajukan (FAQ)</h2>
        {bmiCalculatorFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          const panelId = `bmi-calc-faq-panel-${idx}`;
          return (
            <div key={item.question} className="bmi-calc-faq-item">
              <h3 className="bmi-calc-faq-heading">
                <button
                  type="button"
                  className="bmi-calc-faq-btn"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "-" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div id={panelId} className="bmi-calc-faq-answer">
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