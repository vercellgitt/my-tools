
"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { idKalkulatorTanggalJadianFaqs } from "./faq";
import "./style.css";

interface YmdResult {
  years: number;
  months: number;
  days: number;
}

interface Milestone {
  label: string;
  dateText: string;
}

interface StatsResult {
  error: string;
  ymd: YmdResult;
  totalDays: number;
  totalWeeks: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
  daysToNextAnniv: number;
  nextAnnivText: string;
  milestones: Milestone[];
  summaryText: string;
}

function createEmptyStats(error: string): StatsResult {
  return {
    error,
    ymd: { years: 0, months: 0, days: 0 },
    totalDays: 0,
    totalWeeks: 0,
    totalHours: 0,
    totalMinutes: 0,
    totalSeconds: 0,
    daysToNextAnniv: 0,
    nextAnnivText: "",
    milestones: [],
    summaryText: "",
  };
}

function getTodayIso(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function formatIdDate(d: Date): string {
  const months = [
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

  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

function getYmd(start: Date, end: Date): YmdResult {
  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    days += new Date(end.getFullYear(), end.getMonth(), 0).getDate();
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

export default function KalkulatorTanggalJadianTool() {
  const [startDate, setStartDate] = useState<string>("");
  const [startTime, setStartTime] = useState<string>("");
  const [targetDate, setTargetDate] = useState<string>(getTodayIso);
  const [category, setCategory] = useState<string>("Pacaran");
  const [inclusive, setInclusive] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const stats = useMemo<StatsResult>(() => {
    if (!startDate || !targetDate) {
      return createEmptyStats(
        "Masukkan tanggal mulai dan tanggal target untuk melihat durasi dan milestone otomatis."
      );
    }

    const [sy, sm, sd] = startDate.split("-").map(Number);
    const [sh, smin] = startTime
      ? startTime.split(":").map(Number)
      : [0, 0];

    const [ty, tm, td] = targetDate.split("-").map(Number);

    const start = new Date(sy, sm - 1, sd, sh || 0, smin || 0, 0);
    const target = new Date(ty, tm - 1, td, 23, 59, 59);

    if (Number.isNaN(start.getTime()) || Number.isNaN(target.getTime())) {
      return createEmptyStats("Format tanggal tidak valid.");
    }

    if (target < start) {
      return createEmptyStats(
        "Tanggal target harus sama atau setelah tanggal mulai."
      );
    }

    const diffMs =
      target.getTime() - start.getTime() + (inclusive ? 86400000 : 0);

    const totalSeconds = Math.max(0, Math.floor(diffMs / 1000));
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHours = Math.floor(totalSeconds / 3600);
    const totalDays = Math.max(0, Math.floor(diffMs / 86400000));
    const totalWeeks = Math.floor(totalDays / 7);

    const ymd = getYmd(
      new Date(sy, sm - 1, sd),
      new Date(ty, tm - 1, td)
    );

    const targetStartOfDay = new Date(ty, tm - 1, td);

    let nextAnniv = new Date(ty, sm - 1, sd);

    if (nextAnniv < targetStartOfDay) {
      nextAnniv = new Date(ty + 1, sm - 1, sd);
    }

    const daysToNextAnniv = Math.max(
      0,
      Math.round(
        (nextAnniv.getTime() - targetStartOfDay.getTime()) / 86400000
      )
    );

    const milestoneDays = [
      { label: "100 Hari", days: 100 },
      { label: "200 Hari", days: 200 },
      { label: "365 Hari / 1 Tahun", days: 365 },
      { label: "500 Hari", days: 500 },
      { label: "1.000 Hari", days: 1000 },
    ];

    const milestones: Milestone[] = milestoneDays.map((m) => {
      const mDate = new Date(
        sy,
        sm - 1,
        sd + m.days - (inclusive ? 1 : 0)
      );

      return {
        label: m.label,
        dateText: formatIdDate(mDate),
      };
    });

    const nextAnnivText = formatIdDate(nextAnniv);

    const summaryText = `${category}: ${ymd.years} Tahun, ${ymd.months} Bulan, ${ymd.days} Hari (Total ${totalDays} Hari / ${totalWeeks} Minggu). Peringatan berikutnya dalam ${daysToNextAnniv} hari (${nextAnnivText}).`;

    return {
      error: "",
      ymd,
      totalDays,
      totalWeeks,
      totalHours,
      totalMinutes,
      totalSeconds,
      daysToNextAnniv,
      nextAnnivText,
      milestones,
      summaryText,
    };
  }, [startDate, startTime, targetDate, category, inclusive]);

  const handleCopy = () => {
    if (
      !stats.error &&
      stats.summaryText &&
      typeof navigator !== "undefined" &&
      navigator.clipboard
    ) {
      navigator.clipboard.writeText(stats.summaryText).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  return (
    <div className="kalkulator-tanggal-jadian-1">
      <h1 className="kalkulator-tanggal-jadian-2">
        Kalkulator Tanggal Jadian &amp; Milestone
      </h1>

      <section
        className="kalkulator-tanggal-jadian-3"
        aria-label="Formulir Kalkulator Tanggal Jadian"
      >
        <div className="kalkulator-tanggal-jadian-4">
          <div className="kalkulator-tanggal-jadian-5">
            <label
              htmlFor="ktj-start"
              className="kalkulator-tanggal-jadian-6"
            >
              Tanggal Mulai
            </label>
            <input
              id="ktj-start"
              type="date"
              className="kalkulator-tanggal-jadian-7"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          <div className="kalkulator-tanggal-jadian-5">
            <label
              htmlFor="ktj-time"
              className="kalkulator-tanggal-jadian-6"
            >
              Jam Mulai (Opsional)
            </label>
            <input
              id="ktj-time"
              type="time"
              className="kalkulator-tanggal-jadian-7"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
          </div>

          <div className="kalkulator-tanggal-jadian-5">
            <label
              htmlFor="ktj-target"
              className="kalkulator-tanggal-jadian-6"
            >
              Tanggal Target / Saat Ini
            </label>
            <input
              id="ktj-target"
              type="date"
              className="kalkulator-tanggal-jadian-7"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
            />
          </div>

          <div className="kalkulator-tanggal-jadian-5">
            <label
              htmlFor="ktj-category"
              className="kalkulator-tanggal-jadian-6"
            >
              Kategori Hubungan
            </label>
            <select
              id="ktj-category"
              className="kalkulator-tanggal-jadian-8"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Pacaran">Pacaran</option>
              <option value="Pernikahan">Pernikahan</option>
              <option value="Sahabat">Sahabat</option>
              <option value="Lainnya">Lainnya</option>
            </select>
          </div>
        </div>

        <label
          className="kalkulator-tanggal-jadian-9"
          htmlFor="ktj-inclusive"
        >
          <input
            id="ktj-inclusive"
            type="checkbox"
            checked={inclusive}
            onChange={(e) => setInclusive(e.target.checked)}
          />
          <span>Hitung inklusif (sertakan hari pertama)</span>
        </label>

        {stats.error ? (
          <div className="kalkulator-tanggal-jadian-11" role="alert">
            {stats.error}
          </div>
        ) : (
          <div
            className="kalkulator-tanggal-jadian-10"
            aria-live="polite"
          >
            <p>
              <strong>
                Total Tahun, Bulan &amp; Hari ({category}):
              </strong>{" "}
              {stats.ymd.years} Tahun, {stats.ymd.months} Bulan,{" "}
              {stats.ymd.days} Hari
            </p>

            <p>
              <strong>Total Hari &amp; Minggu:</strong>{" "}
              {stats.totalDays.toLocaleString("id-ID")} hari (
              {stats.totalWeeks.toLocaleString("id-ID")} minggu)
            </p>

            <p>
              <strong>Total Jam, Menit &amp; Detik:</strong>{" "}
              {stats.totalHours.toLocaleString("id-ID")} jam /{" "}
              {stats.totalMinutes.toLocaleString("id-ID")} menit /{" "}
              {stats.totalSeconds.toLocaleString("id-ID")} detik
            </p>

            <p>
              <strong>Hitung Mundur Peringatan Berikutnya:</strong>{" "}
              {stats.daysToNextAnniv} hari lagi ({stats.nextAnnivText})
            </p>

            <p>
              <strong>Daftar Tanggal Milestone:</strong>
            </p>

            <ul className="kalkulator-tanggal-jadian-12">
              {stats.milestones.map((m) => (
                <li key={m.label}>
                  <strong>{m.label}:</strong> {m.dateText}
                </li>
              ))}
            </ul>

            <p>
              <strong>Ringkasan Siap Salin:</strong> {stats.summaryText}
            </p>

            <button
              type="button"
              className="kalkulator-tanggal-jadian-13"
              onClick={handleCopy}
            >
              {copied ? "Ringkasan Tersalin" : "Salin Ringkasan"}
            </button>
          </div>
        )}
      </section>

      <div className="kalkulator-tanggal-jadian-14">
        <p>
          Kalkulator tanggal jadian memudahkan Anda menghitung lama
          kebersamaan sejak tanggal mulai hingga tanggal saat ini atau
          tanggal target. Dengan kalkulator tanggal jadian ini, Anda cukup
          memilih tanggal mulai, kategori hubungan, dan opsi inklusif atau
          eksklusif. Hasil tahun, bulan, hari, minggu, jam, menit, detik,
          serta daftar milestone muncul otomatis.
        </p>

        <p>
          Alat ini juga menampilkan hitung mundur menuju peringatan
          berikutnya dan ringkasan siap salin untuk dibagikan dengan
          praktis.
        </p>

        <h2 className="kalkulator-tanggal-jadian-16">
          Cara Menggunakan Kalkulator Tanggal Jadian
        </h2>

        <p>
          Masukkan tanggal mulai dan opsional jam mulai, lalu pilih
          kategori hubungan seperti Pacaran, Pernikahan, Sahabat, atau
          Lainnya. Tanggal target secara bawaan mengarah ke hari ini dan
          dapat Anda ubah kapan saja.
        </p>

        <p>
          Atur opsi hitung inklusif atau eksklusif sesuai kebutuhan. Jika
          tanggal mulai belum diisi, pesan peringatan akan muncul untuk
          memandu pengisian.
        </p>

        <h2 className="kalkulator-tanggal-jadian-16">
          Milestone Penting dan Hitung Mundur
        </h2>

        <p>
          Kalkulator tanggal jadian menghitung tanggal pencapaian 100
          Hari, 200 Hari, 365 Hari atau 1 Tahun, 500 Hari, dan 1.000 Hari
          secara otomatis. Anda juga melihat hitung mundur ke peringatan
          berikutnya.
        </p>

        <p>
          Informasi milestone membantu Anda menandai hari spesial jauh
          sebelum tanggal perayaan tiba.
        </p>

        <h2 className="kalkulator-tanggal-jadian-16">
          Ringkasan Praktis untuk Berbagai Momen
        </h2>

        <p>
          Gunakan ringkasan siap salin untuk mencatat momen penting pada
          catatan pribadi atau pesan ucapan. Setiap satuan waktu tersusun
          jelas mulai dari tahun hingga detik.
        </p>

        <p>
          Baik untuk hubungan asmara, pernikahan, maupun persahabatan,
          rincian yang tampil membantu menjaga kenangan tetap terukur.
        </p>

        <h2 className="kalkulator-tanggal-jadian-16">
          Tampilan Cepat dan Ramah Akses
        </h2>

        <p>
          Kalkulator tanggal jadian menggunakan gaya CSS langsung dengan
          kontras warna yang jelas serta struktur label yang rapi. Kode
          yang ringan mendukung pemuatan cepat di berbagai perangkat.
        </p>

        <p>
          Nikmati kalkulator tanggal jadian gratis ini kapan saja untuk
          menghitung hari jadi dengan mudah.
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
        <a href="/id/kalkulator-menghitung-hari">
          Kalkulator Menghitung Hari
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
        className="kalkulator-tanggal-jadian-17"
        aria-label="Pertanyaan yang Sering Diajukan"
      >
        <h2 className="kalkulator-tanggal-jadian-16">
          Pertanyaan Umum (FAQ) Kalkulator Tanggal Jadian
        </h2>

        {idKalkulatorTanggalJadianFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;

          return (
            <div
              key={item.question}
              className="kalkulator-tanggal-jadian-18"
            >
              <h3 className="kalkulator-tanggal-jadian-19">
                <button
                  type="button"
                  className="kalkulator-tanggal-jadian-20"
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
                <div className="kalkulator-tanggal-jadian-21">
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
