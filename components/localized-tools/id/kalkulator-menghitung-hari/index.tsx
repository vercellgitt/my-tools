
"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { idKalkulatorMenghitungHariFaqs } from "./faq";
import "./style.css";

const DAY_NAMES = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];

interface DateCalculation {
  error: string;
  totalDays: number;
  ymd: {
    years: number;
    months: number;
    days: number;
  };
  fullWeeks: number;
  remDays: number;
  totalHours: number;
  startDayName: string;
  endDayName: string;
  workdays: number;
  weekends: number;
  leapFebCount: number;
}

function getTodayString(): string {
  const now = new Date();

  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
    now.getDate()
  ).padStart(2, "0")}`;
}

function countLeapFeb29(start: Date, end: Date): number {
  let count = 0;

  for (
    let year = start.getFullYear();
    year <= end.getFullYear();
    year += 1
  ) {
    const isLeap =
      (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

    if (isLeap) {
      const feb29 = new Date(year, 1, 29);

      if (feb29 >= start && feb29 <= end) {
        count += 1;
      }
    }
  }

  return count;
}

function getYearMonthDayDiff(
  start: Date,
  end: Date
): { years: number; months: number; days: number } {
  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;

    const prevMonthLastDay = new Date(
      end.getFullYear(),
      end.getMonth(),
      0
    ).getDate();

    days += prevMonthLastDay;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return {
    years: Math.max(0, years),
    months: Math.max(0, months),
    days: Math.max(0, days),
  };
}

function createEmptyCalculation(error: string): DateCalculation {
  return {
    error,
    totalDays: 0,
    ymd: {
      years: 0,
      months: 0,
      days: 0,
    },
    fullWeeks: 0,
    remDays: 0,
    totalHours: 0,
    startDayName: "",
    endDayName: "",
    workdays: 0,
    weekends: 0,
    leapFebCount: 0,
  };
}

export default function KalkulatorMenghitungHariTool() {
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [includeEndDate, setIncludeEndDate] = useState<boolean>(false);
  const [weekendPreset, setWeekendPreset] = useState<
    "sat-sun" | "fri-sat"
  >("sat-sun");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const calc = useMemo<DateCalculation>(() => {
    if (!startDate || !endDate) {
      return createEmptyCalculation(
        "Pilih tanggal mulai dan tanggal selesai untuk menghitung selisih hari secara otomatis."
      );
    }

    const [sy, sm, sd] = startDate.split("-").map(Number);
    const [ey, em, ed] = endDate.split("-").map(Number);

    const start = new Date(sy, sm - 1, sd);
    const end = new Date(ey, em - 1, ed);

    if (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime()) ||
      start.getFullYear() !== sy ||
      start.getMonth() !== sm - 1 ||
      start.getDate() !== sd ||
      end.getFullYear() !== ey ||
      end.getMonth() !== em - 1 ||
      end.getDate() !== ed
    ) {
      return createEmptyCalculation("Format tanggal tidak valid.");
    }

    if (end < start) {
      return createEmptyCalculation(
        "Tanggal selesai harus sama atau setelah tanggal mulai."
      );
    }

    const msPerDay = 86400000;

    const rawDiffDays = Math.round(
      (end.getTime() - start.getTime()) / msPerDay
    );

    const totalDays = includeEndDate
      ? rawDiffDays + 1
      : rawDiffDays;

    const ymd = getYearMonthDayDiff(start, end);

    const fullWeeks = Math.floor(totalDays / 7);
    const remDays = totalDays % 7;
    const totalHours = totalDays * 24;

    const weekendDaysSet =
      weekendPreset === "sat-sun" ? [0, 6] : [5, 6];

    let workdays = 0;
    let weekends = 0;

    const cursor = new Date(start);

    const steps = includeEndDate
      ? rawDiffDays + 1
      : rawDiffDays;

    for (let i = 0; i < steps; i += 1) {
      if (weekendDaysSet.includes(cursor.getDay())) {
        weekends += 1;
      } else {
        workdays += 1;
      }

      cursor.setDate(cursor.getDate() + 1);
    }

    const leapFebCount = countLeapFeb29(start, end);

    return {
      error: "",
      totalDays,
      ymd,
      fullWeeks,
      remDays,
      totalHours,
      startDayName: DAY_NAMES[start.getDay()],
      endDayName: DAY_NAMES[end.getDay()],
      workdays,
      weekends,
      leapFebCount,
    };
  }, [startDate, endDate, includeEndDate, weekendPreset]);

  const internalLinksHtml = DOMPurify.sanitize(`
    <a href="/id/kalkulator-usia">Kalkulator Usia</a>
    <a href="/id/kalkulator-bmi">Kalkulator BMI</a>
    <a href="/id/cara-hitung-bmi-wanita">Cara Hitung BMI Wanita</a>
    <a href="/id/kalkulator-berat-badan-ideal">Kalkulator Berat Badan Ideal</a>
  `);

  return (
    <div className="kalkulator-menghitung-hari-1">
      <h1 className="kalkulator-menghitung-hari-2">
        Kalkulator Menghitung Hari &amp; Selisih Tanggal
      </h1>

      <section
        className="kalkulator-menghitung-hari-3"
        aria-label="Formulir Kalkulator Menghitung Hari"
      >
        <div className="kalkulator-menghitung-hari-4">
          <div className="kalkulator-menghitung-hari-5">
            <label
              htmlFor="kmh-start"
              className="kalkulator-menghitung-hari-6"
            >
              Tanggal Mulai
            </label>

            <input
              id="kmh-start"
              type="date"
              className="kalkulator-menghitung-hari-7"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />

            <button
              type="button"
              className="kalkulator-menghitung-hari-9"
              onClick={() => setStartDate(getTodayString())}
            >
              Hari ini
            </button>
          </div>

          <div className="kalkulator-menghitung-hari-5">
            <label
              htmlFor="kmh-end"
              className="kalkulator-menghitung-hari-6"
            >
              Tanggal Selesai
            </label>

            <input
              id="kmh-end"
              type="date"
              className="kalkulator-menghitung-hari-7"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />

            <button
              type="button"
              className="kalkulator-menghitung-hari-9"
              onClick={() => setEndDate(getTodayString())}
            >
              Hari ini
            </button>
          </div>

          <div className="kalkulator-menghitung-hari-5">
            <label
              htmlFor="kmh-weekend"
              className="kalkulator-menghitung-hari-6"
            >
              Pengaturan Akhir Pekan / Hari Kerja
            </label>

            <select
              id="kmh-weekend"
              className="kalkulator-menghitung-hari-8"
              value={weekendPreset}
              onChange={(e) =>
                setWeekendPreset(
                  e.target.value as "sat-sun" | "fri-sat"
                )
              }
            >
              <option value="sat-sun">
                Sabtu–Minggu Libur (Senin–Jumat Kerja)
              </option>

              <option value="fri-sat">
                Jumat–Sabtu Libur (Minggu–Kamis Kerja)
              </option>
            </select>
          </div>
        </div>

        <label
          className="kalkulator-menghitung-hari-10"
          htmlFor="kmh-include"
        >
          <input
            id="kmh-include"
            type="checkbox"
            checked={includeEndDate}
            onChange={(e) => setIncludeEndDate(e.target.checked)}
          />

          <span>Sertakan tanggal akhir (inklusif)</span>
        </label>

        {calc.error ? (
          <div
            className="kalkulator-menghitung-hari-12"
            role="alert"
          >
            {calc.error}
          </div>
        ) : (
          <div
            className="kalkulator-menghitung-hari-11"
            aria-live="polite"
          >
            <p>
              <strong>Selisih Total Hari:</strong>{" "}
              {calc.totalDays} hari
            </p>

            <p>
              <strong>Rincian Tahun, Bulan, dan Hari:</strong>{" "}
              {calc.ymd.years} tahun, {calc.ymd.months} bulan,{" "}
              {calc.ymd.days} hari
            </p>

            <p>
              <strong>
                Total Minggu + Sisa Hari &amp; Total Jam:
              </strong>{" "}
              {calc.fullWeeks} minggu {calc.remDays} hari (
              {calc.totalHours.toLocaleString("id-ID")} jam)
            </p>

            <p>
              <strong>Hari Tanggal Mulai &amp; Selesai:</strong>{" "}
              {calc.startDayName} – {calc.endDayName}
            </p>

            <p>
              <strong>
                Hari Kerja, Akhir Pekan &amp; Tahun Kabisat (29 Feb):
              </strong>{" "}
              {calc.workdays} hari kerja, {calc.weekends} akhir pekan,{" "}
              {calc.leapFebCount} tahun kabisat (29 Feb)
            </p>
          </div>
        )}
      </section>

      <div className="kalkulator-menghitung-hari-13">
        <p>
          Kalkulator menghitung hari memudahkan Anda mengetahui jarak
          hari antar-tanggal secara cepat, jelas, dan otomatis. Dengan
          kalkulator menghitung hari ini, Anda dapat memilih tanggal
          awal dan akhir, memakai tombol Hari ini, serta mengatur
          apakah tanggal akhir ikut dihitung. Seluruh hasil tampil
          langsung tanpa perlu menekan tombol proses.
        </p>

        <p>
          Alat kalkulator Hari ini juga merinci jumlah tahun, bulan,
          hari, minggu, jam, hari kerja, akhir pekan, serta jumlah 29
          Februari pada rentang waktu yang dipilih.
        </p>

        <h2 className="kalkulator-menghitung-hari-15">
          Cara Menggunakan Kalkulator Menghitung Hari
        </h2>

        <p>
          Pilih tanggal mulai dan tanggal selesai pada kolom input,
          atau tekan tombol Hari ini untuk mengisi tanggal saat ini
          secara praktis. Sesuaikan centang sertakan tanggal akhir
          sesuai kebutuhan inklusif atau eksklusif.
        </p>

        <p>
          Tentukan pula pengaturan akhir pekan dan hari kerja agar
          rincian hari aktif tampil tepat. Jika salah satu tanggal
          belum dipilih, pesan peringatan akan muncul secara otomatis.
        </p>

        <h2 className="kalkulator-menghitung-hari-15">
          Rincian Satuan Waktu dan Kalender
        </h2>

        <p>
          Kalkulator menghitung hari menampilkan total hari, rincian
          tahun-bulan-hari, jumlah minggu penuh beserta sisa hari, dan
          total jam. Anda juga dapat melihat nama hari pada tanggal
          awal dan akhir.
        </p>

        <p>
          Pemisahan hari kerja dan akhir pekan serta deteksi tahun
          kabisat 29 Februari membantu perencanaan jadwal yang lebih
          teliti.
        </p>

        <h2 className="kalkulator-menghitung-hari-15">
          Penerapan untuk Jadwal dan Proyek
        </h2>

        <p>
          Pengguna dapat memakai kalkulator Hari untuk memperkirakan
          durasi proyek, masa sewa, liburan, atau jarak menuju acara
          penting. Informasi yang ringkas membantu menyusun rencana
          sejak dini.
        </p>

        <p>
          Rincian jam dan minggu sangat berguna untuk membagi tahapan
          kerja ke dalam periode mingguan.
        </p>

        <h2 className="kalkulator-menghitung-hari-15">
          Performa Ringan dan Aksesibilitas
        </h2>

        <p>
          Kalkulator menghitung hari dibangun dengan gaya CSS
          langsung, warna yang kontras, dan struktur aksesibel.
          Halaman dapat dimuat cepat dan mudah dibaca di berbagai
          perangkat.
        </p>

        <p>
          Gunakan kalkulator Hari ini secara gratis kapan saja untuk
          perhitungan kalender harian yang akurat.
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
        <a href="/id/kalkulator-jam-ke-menit">
          Kalkulator Jam ke Menit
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

      <section
        className="kalkulator-menghitung-hari-16"
        aria-label="Pertanyaan yang Sering Diajukan"
      >
        <h2 className="kalkulator-menghitung-hari-15">
          Pertanyaan Umum (FAQ) Kalkulator Menghitung Hari
        </h2>

        {idKalkulatorMenghitungHariFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;

          return (
            <div
              key={item.question}
              className="kalkulator-menghitung-hari-17"
            >
              <h3 className="kalkulator-menghitung-hari-18">
                <button
                  type="button"
                  className="kalkulator-menghitung-hari-19"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenFaqIndex(isOpen ? null : idx)
                  }
                >
                  <span>{item.question}</span>
                  <span>{isOpen ? "−" : "+"}</span>
                </button>
              </h3>

              {isOpen && (
                <div className="kalkulator-menghitung-hari-20">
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
