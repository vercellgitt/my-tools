"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { idKalkulatorDurasiWaktuFaqs } from "./faq";
import "./style.css";

interface ExtraSession {
  id: number;
  startTime: string;
  endTime: string;
}

function parseDateTime(dateStr: string, timeStr: string): Date | null {
  if (!timeStr) return null;
  const [hh, mm, ss] = timeStr.split(":").map(Number);
  if ([hh, mm].some((n) => Number.isNaN(n))) return null;
  const sec = Number.isNaN(ss) ? 0 : ss;
  if (dateStr) {
    const [y, m, d] = dateStr.split("-").map(Number);
    if ([y, m, d].some(Number.isNaN)) return null;
    return new Date(y, m - 1, d, hh, mm, sec);
  }
  return new Date(2026, 0, 1, hh, mm, sec);
}

function format12Hour(timeStr: string): string {
  if (!timeStr) return "-";
  const [hh, mm] = timeStr.split(":").map(Number);
  if ([hh, mm].some(Number.isNaN)) return timeStr;
  const period = hh >= 12 ? "PM" : "AM";
  const h12 = hh % 12 === 0 ? 12 : hh % 12;
  return `${String(h12).padStart(2, "0")}:${String(mm).padStart(2, "0")} ${period}`;
}

export default function KalkulatorDurasiWaktuTool() {
  const [clockFormat, setClockFormat] = useState<"24" | "12">("24");
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [startTime, setStartTime] = useState<string>("");
  const [endTime, setEndTime] = useState<string>("");
  const [breakMinutes, setBreakMinutes] = useState<string>("");
  const [extraSessions, setExtraSessions] = useState<ExtraSession[]>([]);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const addSession = () => {
    setExtraSessions((prev) => [...prev, { id: Date.now() + prev.length, startTime: "", endTime: "" }]);
  };

  const updateSession = (id: number, field: "startTime" | "endTime", value: string) => {
    setExtraSessions((prev) => prev.map((s) => (s.id === id ? { ...s, [field]: value } : s)));
  };

  const result = useMemo(() => {
    if (!startTime || !endTime) {
      return { error: "Masukkan waktu mulai dan waktu selesai untuk melihat durasi otomatis." };
    }

    const startDt = parseDateTime(startDate, startTime);
    const endDt = parseDateTime(endDate || startDate, endTime);

    if (!startDt || !endDt) {
      return { error: "Format tanggal atau waktu tidak valid." };
    }

    let diffMs = endDt.getTime() - startDt.getTime();
    if (!startDate && !endDate && diffMs < 0) {
      diffMs += 24 * 3600 * 1000;
    }

    if (diffMs < 0) {
      return { error: "Waktu selesai lebih awal dari waktu mulai. Periksa kembali tanggal atau jam." };
    }

    let extraMs = 0;
    for (const session of extraSessions) {
      if (session.startTime && session.endTime) {
        const s1 = parseDateTime("", session.startTime);
        const s2 = parseDateTime("", session.endTime);
        if (s1 && s2) {
          let d = s2.getTime() - s1.getTime();
          if (d < 0) d += 24 * 3600 * 1000;
          extraMs += d;
        }
      }
    }

    const breakVal = Math.max(0, Number(breakMinutes || 0));
    const breakMs = breakVal * 60 * 1000;
    const netMs = Math.max(0, diffMs + extraMs - breakMs);

    const totalSeconds = Math.floor(netMs / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const decimalHours = (netMs / (1000 * 3600)).toFixed(2);

    return {
      error: "",
      hours,
      minutes,
      seconds,
      totalMinutes,
      totalSeconds,
      decimalHours,
      startFormatted: clockFormat === "12" ? format12Hour(startTime) : startTime,
      endFormatted: clockFormat === "12" ? format12Hour(endTime) : endTime,
    };
  }, [startDate, endDate, startTime, endTime, breakMinutes, extraSessions, clockFormat]);

  return (
    <div className="kalkulator-durasi-waktu-1">
      <h1 className="kalkulator-durasi-waktu-2">Kalkulator Durasi Waktu &amp; Selisih Jam</h1>

      <section className="kalkulator-durasi-waktu-3" aria-label="Formulir Kalkulator Durasi Waktu">
        <div className="kalkulator-durasi-waktu-4">
          <div className="kalkulator-durasi-waktu-5">
            <span className="kalkulator-durasi-waktu-6">Format Tampilan Waktu</span>
            <div className="kalkulator-durasi-waktu-8">
              <button
                type="button"
                className="kalkulator-durasi-waktu-9"
                aria-pressed={clockFormat === "24"}
                onClick={() => setClockFormat("24")}
              >
                24 Jam
              </button>
              <button
                type="button"
                className="kalkulator-durasi-waktu-9"
                aria-pressed={clockFormat === "12"}
                onClick={() => setClockFormat("12")}
              >
                12 Jam (AM/PM)
              </button>
            </div>
          </div>

          <div className="kalkulator-durasi-waktu-5">
            <label htmlFor="kdw-break" className="kalkulator-durasi-waktu-6">
              Waktu Istirahat / Break (Menit)
            </label>
            <input
              id="kdw-break"
              type="number"
              min="0"
              placeholder="0"
              className="kalkulator-durasi-waktu-7"
              value={breakMinutes}
              onChange={(e) => setBreakMinutes(e.target.value)}
            />
          </div>
        </div>

        <div className="kalkulator-durasi-waktu-4">
          <div className="kalkulator-durasi-waktu-5">
            <label htmlFor="kdw-start-date" className="kalkulator-durasi-waktu-6">
              Tanggal Mulai (Opsional)
            </label>
            <input
              id="kdw-start-date"
              type="date"
              className="kalkulator-durasi-waktu-7"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          <div className="kalkulator-durasi-waktu-5">
            <label htmlFor="kdw-start-time" className="kalkulator-durasi-waktu-6">
              Waktu Mulai
            </label>
            <input
              id="kdw-start-time"
              type="time"
              step="1"
              className="kalkulator-durasi-waktu-7"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
          </div>

          <div className="kalkulator-durasi-waktu-5">
            <label htmlFor="kdw-end-date" className="kalkulator-durasi-waktu-6">
              Tanggal Selesai (Opsional / Lintas Hari)
            </label>
            <input
              id="kdw-end-date"
              type="date"
              className="kalkulator-durasi-waktu-7"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>

          <div className="kalkulator-durasi-waktu-5">
            <label htmlFor="kdw-end-time" className="kalkulator-durasi-waktu-6">
              Waktu Selesai
            </label>
            <input
              id="kdw-end-time"
              type="time"
              step="1"
              className="kalkulator-durasi-waktu-7"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
            />
          </div>
        </div>

        <div className="kalkulator-durasi-waktu-10">
          <strong>Multi-Sesi / Shift Tambahan (Opsional)</strong>
          {extraSessions.map((session, index) => (
            <div key={session.id} className="kalkulator-durasi-waktu-4" style={{ marginTop: "10px" }}>
              <div className="kalkulator-durasi-waktu-5">
                <label htmlFor={`sess-start-${session.id}`} className="kalkulator-durasi-waktu-6">
                  Sesi {index + 2} Mulai
                </label>
                <input
                  id={`sess-start-${session.id}`}
                  type="time"
                  className="kalkulator-durasi-waktu-7"
                  value={session.startTime}
                  onChange={(e) => updateSession(session.id, "startTime", e.target.value)}
                />
              </div>
              <div className="kalkulator-durasi-waktu-5">
                <label htmlFor={`sess-end-${session.id}`} className="kalkulator-durasi-waktu-6">
                  Sesi {index + 2} Selesai
                </label>
                <input
                  id={`sess-end-${session.id}`}
                  type="time"
                  className="kalkulator-durasi-waktu-7"
                  value={session.endTime}
                  onChange={(e) => updateSession(session.id, "endTime", e.target.value)}
                />
              </div>
            </div>
          ))}
          <button type="button" className="kalkulator-durasi-waktu-11" onClick={addSession}>
            + Tambah Sesi / Shift
          </button>
        </div>

        {result.error ? (
          <div className="kalkulator-durasi-waktu-13" role="alert">
            {result.error}
          </div>
        ) : (
          <div className="kalkulator-durasi-waktu-12" aria-live="polite">
            <p>
              <strong>Rentang Waktu:</strong> {result.startFormatted} – {result.endFormatted}
            </p>
            <p>
              <strong>Durasi Bersih (Setelah Istirahat &amp; Multi-Sesi):</strong> {result.hours} Jam {result.minutes}{" "}
              Menit {result.seconds} Detik
            </p>
            <p>
              <strong>Total Menit &amp; Detik:</strong> {result.totalMinutes} menit ({result.totalSeconds} detik)
            </p>
            <p>
              <strong>Jam Desimal:</strong> {result.decimalHours} jam
            </p>
          </div>
        )}
      </section>

      <div className="kalkulator-durasi-waktu-14">
        <p>
          Kalkulator durasi waktu memudahkan Anda menghitung selisih jam, menit, dan detik antara dua waktu secara
          otomatis. Dengan kalkulator waktu ini, Anda dapat memasukkan waktu mulai dan selesai dalam format 12 jam atau
          24 jam serta menambahkan tanggal lintas hari bila diperlukan. Hasil durasi bersih dan jam desimal langsung
          muncul saat input selesai diisi.
        </p>
        <p>
          Fitur pengurangan waktu istirahat dalam menit dan penambahan multi-sesi menjadikan kalkulator jam dan menit ini
          sangat praktis untuk rekapitulasi jam kerja maupun jadwal harian.
        </p>



        <h2 className="kalkulator-durasi-waktu-16">Cara Menggunakan Kalkulator Durasi Waktu</h2>
        <p>
          Pilih format waktu 24 jam atau 12 jam AM/PM lalu masukkan waktu mulai serta waktu selesai pada formulir. Jika
          aktivitas melewati pergantian hari, lengkapi kolom tanggal mulai dan tanggal selesai.
        </p>
        <p>
          Isi lama waktu istirahat dalam menit dan tambahkan sesi kerja bila ada shift tambahan. Seluruh nilai durasi
          akan diperbarui secara otomatis dan menampilkan pesan peringatan jika input belum lengkap.
        </p>

        <h2 className="kalkulator-durasi-waktu-16">Perhitungan Istirahat, Lintas Hari, dan Multi-Sesi</h2>
        <p>
          Kalkulator durasi waktu menghitung selisih kotor terlebih dahulu sebelum mengurangi menit istirahat yang
          diinputkan. Dengan demikian, Anda mengetahui durasi aktif bersih tanpa harus menghitung ulang secara manual.
        </p>
        <p>
          Penambahan multi-sesi membantu menggabungkan beberapa rentang waktu dalam satu hari kerja atau sesi latihan.
          Semua hasil dikonversi sekaligus ke dalam menit, detik, dan jam desimal.
        </p>

        <h2 className="kalkulator-durasi-waktu-16">Manfaat Jam Desimal untuk Kerja dan Proyek</h2>
        <p>
          Format jam desimal memudahkan pencatatan waktu pada lembar kerja proyek, perhitungan honor berbasis jam, serta
          evaluasi produktivitas mingguan. Misalnya, durasi 3 jam 30 menit langsung terbaca sebagai 3.50 jam.
        </p>
        <p>
          Penggunaan kalkulator waktu yang konsisten membantu tim dan individu menyusun laporan waktu yang rapi serta
          mudah diverifikasi.
        </p>

        <h2 className="kalkulator-durasi-waktu-16">Desain Cepat dan Ramah Aksesibilitas</h2>
        <p>
          Tampilan kalkulator durasi waktu menggunakan tata letak yang jelas dengan kontras tinggi dan label input yang
          terstruktur. Kode ringkas membantu halaman dimuat dengan cepat di berbagai perangkat.
        </p>
        <p>
          Anda dapat menggunakan kalkulator jam dan menit ini kapan saja tanpa biaya untuk keperluan pribadi maupun
          profesional.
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
        
    

      <section className="kalkulator-durasi-waktu-17" aria-label="Pertanyaan yang Sering Diajukan">
        <h2 className="kalkulator-durasi-waktu-16">Pertanyaan Umum (FAQ) Kalkulator Durasi Waktu</h2>
        {idKalkulatorDurasiWaktuFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={item.question} className="kalkulator-durasi-waktu-18">
              <h3 className="kalkulator-durasi-waktu-19">
                <button
                  type="button"
                  className="kalkulator-durasi-waktu-20"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span>{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="kalkulator-durasi-waktu-21">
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