"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { idKalkulatorJamKeMenitFaqs } from "./faq";
import "./style.css";

const QUICK_REF = [
  { hours: 0.25, label: "0.25 jam" },
  { hours: 0.5, label: "0.5 jam" },
  { hours: 0.75, label: "0.75 jam" },
  { hours: 1, label: "1 jam" },
  { hours: 1.5, label: "1.5 jam" },
  { hours: 2.5, label: "2.5 jam" },
];

export default function KalkulatorJamKeMenitTool() {
  const [mode, setMode] = useState<"decimal" | "split" | "reverse">("decimal");
  const [decimalHours, setDecimalHours] = useState<string>("");
  const [splitHours, setSplitHours] = useState<string>("");
  const [splitMinutes, setSplitMinutes] = useState<string>("");
  const [reverseMinutes, setReverseMinutes] = useState<string>("");
  const [hourlyRate, setHourlyRate] = useState<string>("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const output = useMemo(() => {
    let totalMinutes = 0;

    if (mode === "decimal") {
      if (decimalHours === "") {
        return { error: "Masukkan nilai jam (bilangan bulat atau desimal, contoh: 2.5) untuk melihat hasil." };
      }
      const h = Number(decimalHours);
      if (Number.isNaN(h) || h < 0) {
        return { error: "Nilai jam harus berupa angka positif." };
      }
      totalMinutes = h * 60;
    } else if (mode === "split") {
      if (splitHours === "" && splitMinutes === "") {
        return { error: "Masukkan nilai Jam dan/atau Menit untuk menghitung konversi otomatis." };
      }
      const h = Number(splitHours || 0);
      const m = Number(splitMinutes || 0);
      if ([h, m].some((n) => Number.isNaN(n) || n < 0)) {
        return { error: "Nilai Jam dan Menit tidak boleh negatif." };
      }
      totalMinutes = h * 60 + m;
    } else {
      if (reverseMinutes === "") {
        return { error: "Masukkan nilai Menit untuk mengonversi ke Jam." };
      }
      const m = Number(reverseMinutes);
      if (Number.isNaN(m) || m < 0) {
        return { error: "Nilai Menit harus berupa angka positif." };
      }
      totalMinutes = m;
    }

    const totalSeconds = Math.round(totalMinutes * 60);
    const wholeHours = Math.floor(totalMinutes / 60);
    const remMinutes = Math.floor(totalMinutes % 60);
    const hhmm = `${String(wholeHours).padStart(2, "0")}:${String(remMinutes).padStart(2, "0")}`;
    const hoursDecimal = (totalMinutes / 60).toFixed(2);

    const rateNum = Number(hourlyRate);
    const hasRate = hourlyRate !== "" && !Number.isNaN(rateNum) && rateNum >= 0;
    const totalPay = hasRate ? (totalMinutes / 60) * rateNum : null;

    return {
      error: "",
      totalMinutes: Number(totalMinutes.toFixed(2)),
      totalSeconds,
      hhmm,
      hoursDecimal,
      totalPay,
    };
  }, [mode, decimalHours, splitHours, splitMinutes, reverseMinutes, hourlyRate]);

  return (
    <div className="kalkulator-jam-ke-menit-1">
      <h1 className="kalkulator-jam-ke-menit-2">Kalkulator Jam ke Menit &amp; Konversi Waktu</h1>

      <section className="kalkulator-jam-ke-menit-3" aria-label="Formulir Kalkulator Jam ke Menit">
        <div className="kalkulator-jam-ke-menit-4">
          <button
            type="button"
            className="kalkulator-jam-ke-menit-5"
            aria-pressed={mode === "decimal"}
            onClick={() => setMode("decimal")}
          >
            Jam Desimal / Bulat
          </button>
          <button
            type="button"
            className="kalkulator-jam-ke-menit-5"
            aria-pressed={mode === "split"}
            onClick={() => setMode("split")}
          >
            Input Terpisah (Jam &amp; Menit)
          </button>
          <button
            type="button"
            className="kalkulator-jam-ke-menit-5"
            aria-pressed={mode === "reverse"}
            onClick={() => setMode("reverse")}
          >
            Mode Balik (Menit ke Jam)
          </button>
        </div>

        <div className="kalkulator-jam-ke-menit-6">
          {mode === "decimal" && (
            <div className="kalkulator-jam-ke-menit-7">
              <label htmlFor="kjm-decimal" className="kalkulator-jam-ke-menit-8">
                Nilai Jam (Contoh: 2.5)
              </label>
              <input
                id="kjm-decimal"
                type="number"
                step="any"
                min="0"
                placeholder="Contoh: 2.5"
                className="kalkulator-jam-ke-menit-9"
                value={decimalHours}
                onChange={(e) => setDecimalHours(e.target.value)}
              />
            </div>
          )}

          {mode === "split" && (
            <>
              <div className="kalkulator-jam-ke-menit-7">
                <label htmlFor="kjm-hours" className="kalkulator-jam-ke-menit-8">
                  Jam
                </label>
                <input
                  id="kjm-hours"
                  type="number"
                  min="0"
                  placeholder="0"
                  className="kalkulator-jam-ke-menit-9"
                  value={splitHours}
                  onChange={(e) => setSplitHours(e.target.value)}
                />
              </div>
              <div className="kalkulator-jam-ke-menit-7">
                <label htmlFor="kjm-minutes" className="kalkulator-jam-ke-menit-8">
                  Menit
                </label>
                <input
                  id="kjm-minutes"
                  type="number"
                  min="0"
                  placeholder="0"
                  className="kalkulator-jam-ke-menit-9"
                  value={splitMinutes}
                  onChange={(e) => setSplitMinutes(e.target.value)}
                />
              </div>
            </>
          )}

          {mode === "reverse" && (
            <div className="kalkulator-jam-ke-menit-7">
              <label htmlFor="kjm-reverse" className="kalkulator-jam-ke-menit-8">
                Total Menit
              </label>
              <input
                id="kjm-reverse"
                type="number"
                step="any"
                min="0"
                placeholder="Contoh: 90"
                className="kalkulator-jam-ke-menit-9"
                value={reverseMinutes}
                onChange={(e) => setReverseMinutes(e.target.value)}
              />
            </div>
          )}

          <div className="kalkulator-jam-ke-menit-7">
            <label htmlFor="kjm-rate" className="kalkulator-jam-ke-menit-8">
              Tarif per Jam (Opsional)
            </label>
            <input
              id="kjm-rate"
              type="number"
              step="any"
              min="0"
              placeholder="Contoh: 50000"
              className="kalkulator-jam-ke-menit-9"
              value={hourlyRate}
              onChange={(e) => setHourlyRate(e.target.value)}
            />
          </div>
        </div>

        {output.error ? (
          <div className="kalkulator-jam-ke-menit-11" role="alert">
            {output.error}
          </div>
        ) : (
          <div className="kalkulator-jam-ke-menit-10" aria-live="polite">
            <p>
              <strong>Total Menit:</strong> {output.totalMinutes} menit
            </p>
            <p>
              <strong>Total Detik:</strong> {output.totalSeconds} detik
            </p>
            <p>
              <strong>Format JJ:MM &amp; Jam Desimal:</strong> {output.hhmm} ({output.hoursDecimal} jam)
            </p>
            {output.totalPay !== null && (
              <p>
                <strong>Total Nilai / Upah:</strong> {output.totalPay?.toLocaleString("id-ID", { maximumFractionDigits: 2 })}
              </p>
            )}
          </div>
        )}

        <table className="kalkulator-jam-ke-menit-12" aria-label="Tabel referensi cepat jam ke menit">
          <thead>
            <tr>
              <th>Jam</th>
              <th>Total Menit</th>
              <th>Total Detik</th>
              <th>Format JJ:MM</th>
            </tr>
          </thead>
          <tbody>
            {QUICK_REF.map((row) => {
              const mins = row.hours * 60;
              const secs = mins * 60;
              const h = Math.floor(row.hours);
              const m = Math.round((row.hours - h) * 60);
              return (
                <tr key={row.label}>
                  <td>{row.label}</td>
                  <td>{mins} menit</td>
                  <td>{secs} detik</td>
                  <td>
                    {String(h).padStart(2, "0")}:{String(m).padStart(2, "0")}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <div className="kalkulator-jam-ke-menit-13">
        <p>
          Kalkulator jam ke menit membantu Anda mengubah satuan jam menjadi menit dan detik secara cepat serta akurat.
          Melalui kalkulator jam ke menit ini, Anda dapat mengetik angka desimal maupun bilangan bulat atau beralih ke
          input terpisah jam dan menit. Hasil konversi langsung muncul otomatis tanpa menekan tombol tambahan.
        </p>
        <p>
          Tersedia juga mode balik dari menit ke jam, kolom tarif per jam opsional untuk menghitung nilai upah, serta
          tabel referensi cepat untuk angka jam umum.
        </p>

        <h2 className="kalkulator-jam-ke-menit-15">Cara Menggunakan Kalkulator Jam ke Menit</h2>
        <p>
          Pilih mode input yang sesuai, baik jam desimal atau bulat, input terpisah jam dan menit, maupun mode balik
          dari menit ke jam. Masukkan angka pada kolom yang tersedia dan lihat perubahan hasil secara langsung.
        </p>
        <p>
          Jika ingin menghitung estimasi upah atau biaya kerja, isi tarif per jam pada kolom opsional. Apabila input
          masih kosong atau tidak sesuai, pesan peringatan akan tampil di bawah formulir.
        </p>

        <h2 className="kalkulator-jam-ke-menit-15">Mode Konversi Bolak-Balik dan Tarif</h2>
        <p>
          Kalkulator jam ke menit mendukung perhitungan dua arah sehingga Anda mudah berpindah antara satuan jam dan
          menit. Format JJ:MM dan jam desimal ditampilkan berdampingan agar memudahkan pencatatan waktu.
        </p>
        <p>
          Perhitungan nilai atau upah memanfaatkan jam desimal yang presisi sehingga cocok untuk estimasi pekerjaan
          berbasis waktu.
        </p>

        <h2 className="kalkulator-jam-ke-menit-15">Panduan Tabel Referensi Cepat</h2>
        <p>
          Tabel referensi cepat membantu memeriksa padanan nilai seperti 0.25 jam (15 menit), 0.5 jam (30 menit), dan
          0.75 jam (45 menit). Acuan ini menghemat waktu saat menyusun jadwal atau memeriksa laporan durasi.
        </p>
        <p>
          Setiap baris memperlihatkan total menit, total detik, serta format jam dan menit standar.
        </p>

        <h2 className="kalkulator-jam-ke-menit-15">Akses Cepat dan Ramah Pengguna</h2>
        <p>
          Kalkulator jam ke menit ini dirancang dengan struktur sederhana, kontras warna jelas, dan performa ringan.
          Halaman dapat dibuka dengan cepat di berbagai peramban untuk membantu aktivitas harian Anda.
        </p>
        <p>
          Gunakan kalkulator jam ke menit ini kapan saja untuk kebutuhan akademik, administrasi, maupun kerja proyek.
        </p>
      </div>

{/* Internal and External Links */}
<div className="maintenance-1">
  <p>
    Kalkulator dan alat berikut juga bisa sangat membantu:
  </p>

  <p
    dangerouslySetInnerHTML={{
      __html: DOMPurify.sanitize(`
        <a href="/id/kalkulator-tanggal">
          Kalkulator Tanggal
        </a>
        <a href="/id/kalkulator-durasi-waktu">
          Kalkulator Durasi Waktu
        </a>
        <a href="/id/kalkulator-menghitung-hari">
          Kalkulator Menghitung Hari
        </a>
        <a href="/id/kalkulator-tanggal-jadian">
          Kalkulator Tanggal Jadian
        </a>
        <a href="/id/kalkulator-usia">
          Kalkulator Usia
        </a>
        <a href="/id/kalkulator-bmi">
          Kalkulator BMI
        </a>
      `)
    }}
  />
</div>
      <section className="kalkulator-jam-ke-menit-16" aria-label="Pertanyaan yang Sering Diajukan">
        <h2 className="kalkulator-jam-ke-menit-15">Pertanyaan Umum (FAQ) Kalkulator Jam ke Menit</h2>
        {idKalkulatorJamKeMenitFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={item.question} className="kalkulator-jam-ke-menit-17">
              <h3 className="kalkulator-jam-ke-menit-18">
                <button
                  type="button"
                  className="kalkulator-jam-ke-menit-19"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span>{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="kalkulator-jam-ke-menit-20">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}