"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { idKalkulatorTanggalFaqs } from "./faq";
import "./style.css";

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function getIsoWeekNumber(date: Date): number {
  const utcDate = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = utcDate.getUTCDay() || 7;
  utcDate.setUTCDate(utcDate.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(utcDate.getUTCFullYear(), 0, 1));
  return Math.ceil((((utcDate.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
}

function countWeekdaysAndWeekendsBetween(start: Date, end: Date): { weekdays: number; weekends: number } {
  const a = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  const b = new Date(end.getFullYear(), end.getMonth(), end.getDate());
  if (a.getTime() === b.getTime()) return { weekdays: 0, weekends: 0 };
  const dir = a < b ? 1 : -1;
  let weekdays = 0;
  let weekends = 0;
  const cursor = new Date(a);
  while (cursor.getTime() !== b.getTime()) {
    cursor.setDate(cursor.getDate() + dir);
    const day = cursor.getDay();
    if (day === 0 || day === 6) weekends += 1;
    else weekdays += 1;
  }
  return { weekdays, weekends };
}

export default function KalkulatorTanggalTool() {
  const [startDate, setStartDate] = useState<string>(getTodayIso);
  const [operation, setOperation] = useState<"add" | "sub">("add");
  const [years, setYears] = useState<string>("");
  const [months, setMonths] = useState<string>("");
  const [weeks, setWeeks] = useState<string>("");
  const [days, setDays] = useState<string>("");
  const [weekdaysOnly, setWeekdaysOnly] = useState<boolean>(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const calculation = useMemo(() => {
    if (!startDate) {
      return { error: "Silakan pilih tanggal mulai terlebih dahulu." };
    }
    const parts = startDate.split("-").map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) {
      return { error: "Format tanggal mulai tidak valid." };
    }

    const yVal = Number(years || 0);
    const mVal = Number(months || 0);
    const wVal = Number(weeks || 0);
    const dVal = Number(days || 0);

    if ([yVal, mVal, wVal, dVal].some((n) => n < 0)) {
      return { error: "Nilai tahun, bulan, minggu, atau hari tidak boleh negatif." };
    }

    if (yVal === 0 && mVal === 0 && wVal === 0 && dVal === 0) {
      return {
        error: "Masukkan minimal satu nilai tahun, bulan, minggu, atau hari untuk menghitung perubahan tanggal.",
      };
    }

    const sign = operation === "add" ? 1 : -1;
    const base = new Date(parts[0], parts[1] - 1, parts[2]);
    const result = new Date(parts[0], parts[1] - 1, parts[2]);

    result.setFullYear(result.getFullYear() + sign * yVal);
    result.setMonth(result.getMonth() + sign * mVal);

    const calendarDaysDelta = sign * (wVal * 7 + dVal);

    if (weekdaysOnly && calendarDaysDelta !== 0) {
      const step = calendarDaysDelta > 0 ? 1 : -1;
      let remaining = Math.abs(calendarDaysDelta);
      while (remaining > 0) {
        result.setDate(result.getDate() + step);
        const dow = result.getDay();
        if (dow !== 0 && dow !== 6) {
          remaining -= 1;
        }
      }
    } else {
      result.setDate(result.getDate() + calendarDaysDelta);
    }

    const dayNames = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
    const monthNames = [
      "Januari",
      "Februari",
      "Maret",
      "April",
      "Mei",
      "Juni",
      "Juli",
      "Agustus",
      "September",
      "Oktober",
      "November",
      "Desember",
    ];

    const formattedDate = `${result.getDate()} ${monthNames[result.getMonth()]} ${result.getFullYear()}`;
    const dayName = dayNames[result.getDay()];
    const weekNumber = getIsoWeekNumber(result);
    const leap = isLeapYear(result.getFullYear()) || isLeapYear(base.getFullYear());
    const breakdown = countWeekdaysAndWeekendsBetween(base, result);

    return {
      error: "",
      formattedDate,
      dayName,
      weekNumber,
      leap,
      breakdown,
    };
  }, [startDate, operation, years, months, weeks, days, weekdaysOnly]);

  const applyQuickPreset = (presetDays: number, presetYears = 0) => {
    setOperation("add");
    setYears(presetYears > 0 ? String(presetYears) : "");
    setMonths("");
    setWeeks("");
    setDays(presetDays > 0 ? String(presetDays) : "");
  };

  return (
    <div className="kalkulator-tanggal-1">
      <h1 className="kalkulator-tanggal-2">Kalkulator Tanggal Online Akurat</h1>

      <section className="kalkulator-tanggal-3" aria-label="Formulir Kalkulator Tanggal">
        <div className="kalkulator-tanggal-4">
          <div className="kalkulator-tanggal-5">
            <label htmlFor="kt-start-date" className="kalkulator-tanggal-6">
              Tanggal Mulai
            </label>
            <input
              id="kt-start-date"
              type="date"
              className="kalkulator-tanggal-7"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          <div className="kalkulator-tanggal-5">
            <span className="kalkulator-tanggal-6">Operasi Perhitungan</span>
            <div className="kalkulator-tanggal-9" role="group" aria-label="Pilih operasi tambah atau kurang">
              <button
                type="button"
                className="kalkulator-tanggal-10"
                aria-pressed={operation === "add"}
                onClick={() => setOperation("add")}
              >
                + Tambah
              </button>
              <button
                type="button"
                className="kalkulator-tanggal-10"
                aria-pressed={operation === "sub"}
                onClick={() => setOperation("sub")}
              >
                - Kurangi
              </button>
            </div>
          </div>
        </div>

        <div className="kalkulator-tanggal-4">
          <div className="kalkulator-tanggal-5">
            <label htmlFor="kt-years" className="kalkulator-tanggal-6">
              Tahun
            </label>
            <input
              id="kt-years"
              type="number"
              min="0"
              placeholder="0"
              className="kalkulator-tanggal-8"
              value={years}
              onChange={(e) => setYears(e.target.value)}
            />
          </div>

          <div className="kalkulator-tanggal-5">
            <label htmlFor="kt-months" className="kalkulator-tanggal-6">
              Bulan
            </label>
            <input
              id="kt-months"
              type="number"
              min="0"
              placeholder="0"
              className="kalkulator-tanggal-8"
              value={months}
              onChange={(e) => setMonths(e.target.value)}
            />
          </div>

          <div className="kalkulator-tanggal-5">
            <label htmlFor="kt-weeks" className="kalkulator-tanggal-6">
              Minggu
            </label>
            <input
              id="kt-weeks"
              type="number"
              min="0"
              placeholder="0"
              className="kalkulator-tanggal-8"
              value={weeks}
              onChange={(e) => setWeeks(e.target.value)}
            />
          </div>

          <div className="kalkulator-tanggal-5">
            <label htmlFor="kt-days" className="kalkulator-tanggal-6">
              Hari
            </label>
            <input
              id="kt-days"
              type="number"
              min="0"
              placeholder="0"
              className="kalkulator-tanggal-8"
              value={days}
              onChange={(e) => setDays(e.target.value)}
            />
          </div>
        </div>

        <div className="kalkulator-tanggal-11" aria-label="Tombol cepat penambahan tanggal">
          <button type="button" className="kalkulator-tanggal-12" onClick={() => applyQuickPreset(7)}>
            +7 Hari
          </button>
          <button type="button" className="kalkulator-tanggal-12" onClick={() => applyQuickPreset(30)}>
            +30 Hari
          </button>
          <button type="button" className="kalkulator-tanggal-12" onClick={() => applyQuickPreset(90)}>
            +90 Hari
          </button>
          <button type="button" className="kalkulator-tanggal-12" onClick={() => applyQuickPreset(0, 1)}>
            +1 Tahun
          </button>
        </div>

        <label className="kalkulator-tanggal-13" htmlFor="kt-weekdays-only">
          <input
            id="kt-weekdays-only"
            type="checkbox"
            checked={weekdaysOnly}
            onChange={(e) => setWeekdaysOnly(e.target.checked)}
          />
          <span>Hitung hari kerja saja (Senin–Jumat, opsional)</span>
        </label>

        {calculation.error ? (
          <div className="kalkulator-tanggal-15" role="alert">
            {calculation.error}
          </div>
        ) : (
          <div className="kalkulator-tanggal-14" aria-live="polite">
            <p>
              <strong>Tanggal Hasil Akhir:</strong> {calculation.formattedDate}
            </p>
            <p>
              <strong>Nama Hari &amp; Nomor Minggu:</strong> {calculation.dayName} — Minggu ke-{calculation.weekNumber}
            </p>
            <p>
              <strong>Catatan Tahun Kabisat:</strong>{" "}
              {calculation.leap ? "Termasuk tahun kabisat (Februari 29 hari)." : "Bukan tahun kabisat."}
            </p>
            <p>
              <strong>Rincian Perhitungan:</strong> {calculation.breakdown?.weekdays} hari kerja vs{" "}
              {calculation.breakdown?.weekends} hari akhir pekan
              {weekdaysOnly ? " (mode hari kerja aktif)" : " (kalender penuh)"}.
            </p>
          </div>
        )}
      </section>

      <div className="kalkulator-tanggal-16">
        <p>
          Kalkulator tanggal ini membantu Anda menghitung perubahan tanggal secara instan untuk kebutuhan harian, jadwal
          kerja, maupun tenggat waktu penting. Dengan kalkulator tanggal yang responsif, Anda cukup memilih tanggal mulai
          dan mengisi tahun, bulan, minggu, atau hari tanpa menekan tombol hitung. Hasil akhir langsung tampil otomatis
          bersama nama hari, nomor minggu, serta catatan tahun kabisat.
        </p>
        <p>
          Baik saat Anda perlu menambah jadwal pengiriman maupun mengurangi tanggal jatuh tempo, alat ini menyesuaikan
          panjang tiap bulan secara akurat. Anda juga dapat mengaktifkan opsi hari kerja saja agar perhitungan fokus pada
          hari Senin sampai Jumat.
        </p>
        
        <h2 className="kalkulator-tanggal-18">Cara Menggunakan Kalkulator Tanggal</h2>
        <p>
          Langkah pertama adalah menentukan tanggal mulai pada kolom input yang tersedia, di mana tanggal hari ini sudah
          disiapkan sebagai acuan awal. Selanjutnya, pilih operasi tambah atau kurang sesuai kebutuhan perhitungan jadwal
          Anda.
        </p>
        <p>
          Isi nilai tahun, bulan, minggu, atau hari secara langsung atau klik tombol cepat seperti +7 Hari, +30 Hari,
          +90 Hari, dan +1 Tahun. Setiap perubahan input akan memperbarui hasil secara otomatis dan menampilkan pesan
          peringatan jika input masih kosong.
        </p>

        <h2 className="kalkulator-tanggal-18">Fitur Unggulan Perhitungan Kalender</h2>
        <p>
          Kalkulator tanggal mendukung kombinasi penambahan dan pengurangan multi-satuan waktu dalam satu kali proses.
          Sistem otomatis membaca jumlah hari pada setiap bulan serta mendeteksi tahun kabisat agar akurasi tetap terjaga.
        </p>
        <p>
          Pengguna juga memperoleh informasi nama hari dan nomor minggu kalender untuk mempermudah sinkronisasi agenda
          tim. Rincian perbandingan hari kerja dan akhir pekan membantu membedakan durasi aktif dan waktu libur.
        </p>

        <h2 className="kalkulator-tanggal-18">Contoh Penggunaan Sehari-Hari</h2>
        <p>
          Dalam aktivitas perkantoran, kalkulator tanggal sering dipakai untuk menentukan tanggal jatuh tempo faktur 30
          hari atau 90 hari ke depan. Pada sektor HRD dan operasional, mode hari kerja membantu memperkirakan masa
          orientasi atau jadwal serah terima dokumen.
        </p>
        <p>
          Untuk keperluan pribadi, Anda dapat menghitung tanggal mundur persiapan acara, perpanjangan dokumen, atau
          evaluasi target bulanan. Semua proses berlangsung cepat tanpa membebani perangkat Anda.
        </p>

        <h2 className="kalkulator-tanggal-18">Keunggulan Akurasi dan Kecepatan</h2>
        <p>
          Antarmuka kalkulator tanggal dirancang bersih dengan kontras warna yang jelas agar nyaman dibaca di layar
          kecil maupun besar. Struktur elemen yang teratur mendukung aksesibilitas yang baik dan waktu pemuatan yang
          singkat.
        </p>
        <p>
          Dengan kalkulasi instan di sisi klien, Anda tidak perlu menunggu pemrosesan ulang halaman setiap kali
          mengubah angka. Hal ini membuat perencanaan jadwal menjadi lebih praktis dan minim kesalahan.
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
        <a href="/id/kalkulator-durasi-waktu">
          Kalkulator Durasi Waktu
        </a>
        <a href="/id/kalkulator-jam-ke-menit">
          Kalkulator Jam ke Menit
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

      <section className="kalkulator-tanggal-19" aria-label="Pertanyaan yang Sering Diajukan">
        <h2 className="kalkulator-tanggal-18">Pertanyaan Umum (FAQ) Kalkulator Tanggal</h2>
        {idKalkulatorTanggalFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={item.question} className="kalkulator-tanggal-20">
              <h3 className="kalkulator-tanggal-21">
                <button
                  type="button"
                  className="kalkulator-tanggal-22"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span>{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="kalkulator-tanggal-23">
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