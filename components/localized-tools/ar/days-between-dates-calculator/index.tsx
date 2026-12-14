"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { arDaysBetweenDatesCalculatorFaqs } from "./faq";
import "./style.css";

type WeekendPreset = "fri-sat" | "sat-sun" | "fri-only" | "sun-only" | "custom";

interface ParsedDate {
  year: number;
  month: number;
  day: number;
  utcMs: number;
  dateObj: Date;
}

const MS_PER_DAY = 86400000;

const ARABIC_WEEKDAYS = [
  "الأحد",
  "الإثنين",
  "الثلاثاء",
  "الأربعاء",
  "الخميس",
  "الجمعة",
  "السبت",
];

const ALL_DAYS_OPTIONS: { index: number; label: string }[] = [
  { index: 6, label: "السبت" },
  { index: 0, label: "الأحد" },
  { index: 1, label: "الإثنين" },
  { index: 2, label: "الثلاثاء" },
  { index: 3, label: "الأربعاء" },
  { index: 4, label: "الخميس" },
  { index: 5, label: "الجمعة" },
];

function parseDateOnly(value: string): ParsedDate | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [y, m, d] = value.split("-").map(Number);
  if (!y || m < 1 || m > 12 || d < 1 || d > 31) return null;
  const dateObj = new Date(Date.UTC(y, m - 1, d));
  if (
    dateObj.getUTCFullYear() !== y ||
    dateObj.getUTCMonth() !== m - 1 ||
    dateObj.getUTCDate() !== d
  ) {
    return null;
  }
  return { year: y, month: m, day: d, utcMs: dateObj.getTime(), dateObj };
}

function parseTimeMinutes(timeValue: string): number | null {
  if (!/^\d{2}:\d{2}$/.test(timeValue)) return null;
  const [hh, mm] = timeValue.split(":").map(Number);
  if (hh < 0 || hh > 23 || mm < 0 || mm > 59) return null;
  return hh * 60 + mm;
}

function getDaysInMonthUtc(year: number, monthZeroBased: number): number {
  return new Date(Date.UTC(year, monthZeroBased + 1, 0)).getUTCDate();
}

function calcYearMonthDay(
  start: { year: number; month: number; day: number },
  end: { year: number; month: number; day: number }
) {
  let years = end.year - start.year;
  let months = end.month - start.month;
  let days = end.day - start.day;

  if (days < 0) {
    months -= 1;
    const prevYear = end.month - 1 === 0 ? end.year - 1 : end.year;
    const prevMonth0 = end.month - 1 === 0 ? 11 : end.month - 2;
    days += getDaysInMonthUtc(prevYear, prevMonth0);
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

function getIsoWeek(dateObj: Date): number {
  const temp = new Date(
    Date.UTC(dateObj.getUTCFullYear(), dateObj.getUTCMonth(), dateObj.getUTCDate())
  );
  const dayNum = temp.getUTCDay() || 7;
  temp.setUTCDate(temp.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(temp.getUTCFullYear(), 0, 1));
  return Math.ceil(((temp.getTime() - yearStart.getTime()) / MS_PER_DAY + 1) / 7);
}

function getDayOfYear(dateObj: Date): number {
  const startOfYear = new Date(Date.UTC(dateObj.getUTCFullYear(), 0, 1));
  return Math.floor((dateObj.getTime() - startOfYear.getTime()) / MS_PER_DAY) + 1;
}

function formatDateInfo(p: ParsedDate): string {
  const dayName = ARABIC_WEEKDAYS[p.dateObj.getUTCDay()];
  const yyyy = String(p.year);
  const mm = String(p.month).padStart(2, "0");
  const dd = String(p.day).padStart(2, "0");
  return `${dayName} (${yyyy}/${mm}/${dd}) — الأسبوع ${getIsoWeek(p.dateObj)} — اليوم ${getDayOfYear(p.dateObj)}`;
}

function formatNumber(n: number): string {
  return n.toLocaleString("en-US");
}

function getLocalTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function DaysBetweenDatesCalculatorAr() {
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [includeEndDate, setIncludeEndDate] = useState<boolean>(false);
  const [excludeWeekends, setExcludeWeekends] = useState<boolean>(true);
  const [weekendPreset, setWeekendPreset] = useState<WeekendPreset>("fri-sat");
  const [customWeekendDays, setCustomWeekendDays] = useState<number[]>([5, 6]);
  const [includeTime, setIncludeTime] = useState<boolean>(false);
  const [startTime, setStartTime] = useState<string>("");
  const [endTime, setEndTime] = useState<string>("");
  const [copiedText, setCopiedText] = useState<string>("");
  const [openFaqIndices, setOpenFaqIndices] = useState<number[]>([]);

  const parsedStart = useMemo(() => parseDateOnly(startDate), [startDate]);
  const parsedEnd = useMemo(() => parseDateOnly(endDate), [endDate]);

  const activeWeekendDays = useMemo<number[]>(() => {
    switch (weekendPreset) {
      case "sat-sun":
        return [6, 0];
      case "fri-only":
        return [5];
      case "sun-only":
        return [0];
      case "custom":
        return customWeekendDays;
      case "fri-sat":
      default:
        return [5, 6];
    }
  }, [weekendPreset, customWeekendDays]);

  const calculation = useMemo(() => {
    if (!parsedStart || !parsedEnd) return null;

    let first = parsedStart;
    let second = parsedEnd;
    let wasSwapped = false;

    if (first.utcMs > second.utcMs) {
      first = parsedEnd;
      second = parsedStart;
      wasSwapped = true;
    }

    let extraMinutesDiff = 0;
    if (includeTime) {
      const t1 = parseTimeMinutes(startTime);
      const t2 = parseTimeMinutes(endTime);
      if (t1 !== null && t2 !== null) {
        if (!wasSwapped) {
          extraMinutesDiff = t2 - t1;
        } else {
          extraMinutesDiff = Math.abs(t2 - t1);
        }
      }
    }

    const baseDays = Math.round((second.utcMs - first.utcMs) / MS_PER_DAY);
    const totalDays = Math.max(0, baseDays + (includeEndDate ? 1 : 0));

    const adjustedEndUtc = includeEndDate
      ? second.utcMs + MS_PER_DAY
      : second.utcMs;
    const adjustedEndObj = new Date(adjustedEndUtc);
    const ymd = calcYearMonthDay(first, {
      year: adjustedEndObj.getUTCFullYear(),
      month: adjustedEndObj.getUTCMonth() + 1,
      day: adjustedEndObj.getUTCDate(),
    });

    const fullWeeks = Math.floor(totalDays / 7);
    const remainingDays = totalDays % 7;
    const decimalWeeks = (totalDays / 7).toFixed(2);

    let weekendDaysCount = 0;
    for (let cursor = first.utcMs; cursor < adjustedEndUtc; cursor += MS_PER_DAY) {
      const dow = new Date(cursor).getUTCDay();
      if (activeWeekendDays.includes(dow)) {
        weekendDaysCount += 1;
      }
    }

    const workingDaysCount = Math.max(0, totalDays - weekendDaysCount);

    const totalMinutes = Math.max(0, totalDays * 1440 + extraMinutesDiff);
    const totalSeconds = totalMinutes * 60;
    const totalHoursDisplay = (totalMinutes / 60).toFixed(
      includeTime && extraMinutesDiff !== 0 ? 2 : 0
    );

    return {
      first,
      second,
      wasSwapped,
      totalDays,
      ymd,
      fullWeeks,
      remainingDays,
      decimalWeeks,
      weekendDaysCount,
      workingDaysCount,
      totalHoursDisplay,
      totalMinutes,
      totalSeconds,
    };
  }, [
    parsedStart,
    parsedEnd,
    includeEndDate,
    activeWeekendDays,
    includeTime,
    startTime,
    endTime,
  ]);

  function handleSetToday(target: "start" | "end") {
    const todayIso = getLocalTodayIso();
    if (target === "start") {
      setStartDate(todayIso);
    } else {
      setEndDate(todayIso);
    }
    setCopiedText("");
  }

  function handleSwapDates() {
    setStartDate(endDate);
    setEndDate(startDate);
    if (includeTime) {
      setStartTime(endTime);
      setEndTime(startTime);
    }
    setCopiedText("");
  }

  function handleToggleCustomDay(dayIdx: number) {
    setWeekendPreset("custom");
    setCustomWeekendDays((prev) =>
      prev.includes(dayIdx) ? prev.filter((d) => d !== dayIdx) : [...prev, dayIdx]
    );
  }

  function handleCopyResult() {
    if (!calculation) return;
    const lines = [
      `إجمالي الأيام: ${formatNumber(calculation.totalDays)} يوم`,
      `المدة التفصيلية: ${formatNumber(calculation.ymd.years)} سنة، ${formatNumber(calculation.ymd.months)} شهر، ${formatNumber(calculation.ymd.days)} يوم`,
      `الأسابيع والأيام المتبقية: ${formatNumber(calculation.fullWeeks)} أسبوع و ${formatNumber(calculation.remainingDays)} يوم (${formatNumber(Number(calculation.decimalWeeks))} أسبوع)`,
      ...(excludeWeekends
        ? [
            `أيام العمل الفعلية: ${formatNumber(calculation.workingDaysCount)} يوم`,
            `أيام العطلة الأسبوعية: ${formatNumber(calculation.weekendDaysCount)} يوم`,
          ]
        : []),
      `إجمالي الساعات: ${calculation.totalHoursDisplay}`,
      `إجمالي الدقائق: ${formatNumber(calculation.totalMinutes)}`,
      `إجمالي الثواني: ${formatNumber(calculation.totalSeconds)}`,
      `البداية: ${formatDateInfo(calculation.first)}`,
      `النهاية: ${formatDateInfo(calculation.second)}`,
    ];

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(lines.join("\n"))
        .then(() => setCopiedText("تم نسخ النتيجة بنجاح"))
        .catch(() => setCopiedText("تعذر النسخ التلقائي"));
    }
  }

  function handleReset() {
    setStartDate("");
    setEndDate("");
    setIncludeEndDate(false);
    setExcludeWeekends(true);
    setWeekendPreset("fri-sat");
    setCustomWeekendDays([5, 6]);
    setIncludeTime(false);
    setStartTime("");
    setEndTime("");
    setCopiedText("");
  }

  function toggleFaq(idx: number) {
    setOpenFaqIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  }

  const relatedLinksHtml = DOMPurify.sanitize(`
    <a href="/ar/age-calculator">
      حاسبة العمر
    </a>
    <a href="/ar/calculate-body-mass">
      حاسبة مؤشر كتلة الجسم
    </a>
    <a href="/ar/ideal-weight-calculator">
      حاسبة الوزن المثالي
    </a>
    <a href="/ar/calorie-calculator">
      حاسبة السعرات الحرارية
    </a>
    <a href="/ar/protein-carbs-fat-calculator">
      حاسبة البروتين والكربوهيدرات والدهون
    </a>
    <a href="/ar/body-fat-calculator">
      حاسبة نسبة الدهون في الجسم
    </a>
    <a href="/ar/healthy-diet-plan-generator">
      مولد خطة النظام الغذائي الصحي
    </a>
  `);

  return (
    <section className="calculate-days-1" aria-label="حاسبة عدد الأيام بين تاريخين">
      <div className="calculate-days-2">
        <h1 className="calculate-days-3">
          حساب عدد الأيام بين تاريخين بدقة وسرعة
        </h1>

        <div className="calculate-days-4">
          <div className="calculate-days-5">
            <div className="calculate-days-6">
              <div className="calculate-days-7">
                <label htmlFor="ar-start-date" className="calculate-days-8">
                  تاريخ البداية
                </label>
                <button
                  type="button"
                  className="calculate-days-9"
                  onClick={() => handleSetToday("start")}
                >
                  اليوم
                </button>
              </div>
              <input
                id="ar-start-date"
                type="date"
                className="calculate-days-10"
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  setCopiedText("");
                }}
                aria-invalid={!parsedStart}
                aria-describedby="ar-start-error"
              />
              {!parsedStart && (
                <p id="ar-start-error" className="calculate-days-11" role="alert">
                  يرجى إكمال إدخال تاريخ البداية بشكل صحيح
                </p>
              )}
            </div>

            <div className="calculate-days-6">
              <div className="calculate-days-7">
                <label htmlFor="ar-end-date" className="calculate-days-8">
                  تاريخ النهاية
                </label>
                <button
                  type="button"
                  className="calculate-days-9"
                  onClick={() => handleSetToday("end")}
                >
                  اليوم
                </button>
              </div>
              <input
                id="ar-end-date"
                type="date"
                className="calculate-days-10"
                value={endDate}
                onChange={(e) => {
                  setEndDate(e.target.value);
                  setCopiedText("");
                }}
                aria-invalid={!parsedEnd}
                aria-describedby="ar-end-error"
              />
              {!parsedEnd && (
                <p id="ar-end-error" className="calculate-days-11" role="alert">
                  يرجى إكمال إدخال تاريخ النهاية بشكل صحيح
                </p>
              )}
            </div>
          </div>

          <div className="calculate-days-12">
            <div className="calculate-days-13">
              <div className="calculate-days-14">
                <label htmlFor="ar-include-end" className="calculate-days-15">
                  <input
                    id="ar-include-end"
                    type="checkbox"
                    className="calculate-days-16"
                    checked={includeEndDate}
                    onChange={(e) => setIncludeEndDate(e.target.checked)}
                  />
                  <span>تضمين تاريخ النهاية (+1 يوم)</span>
                </label>

                <label htmlFor="ar-exclude-weekends" className="calculate-days-15">
                  <input
                    id="ar-exclude-weekends"
                    type="checkbox"
                    className="calculate-days-16"
                    checked={excludeWeekends}
                    onChange={(e) => setExcludeWeekends(e.target.checked)}
                  />
                  <span>حساب أيام العمل واستبعاد العطلة الأسبوعية</span>
                </label>

                <label htmlFor="ar-include-time" className="calculate-days-15">
                  <input
                    id="ar-include-time"
                    type="checkbox"
                    className="calculate-days-16"
                    checked={includeTime}
                    onChange={(e) => setIncludeTime(e.target.checked)}
                  />
                  <span>تضمين الوقت</span>
                </label>
              </div>

              <button
                type="button"
                className="calculate-days-9"
                onClick={handleSwapDates}
              >
                تبديل التاريخين
              </button>
            </div>

            {excludeWeekends && (
              <div className="calculate-days-17">
                <label htmlFor="ar-weekend-preset" className="calculate-days-8">
                  العطلة الأسبوعية:
                </label>
                <select
                  id="ar-weekend-preset"
                  className="calculate-days-18"
                  value={weekendPreset}
                  onChange={(e) => setWeekendPreset(e.target.value as WeekendPreset)}
                >
                  <option value="fri-sat">الجمعة والسبت</option>
                  <option value="sat-sun">السبت والأحد</option>
                  <option value="fri-only">الجمعة فقط</option>
                  <option value="sun-only">الأحد فقط</option>
                  <option value="custom">عطلة مخصصة</option>
                </select>

                {weekendPreset === "custom" && (
                  <div className="calculate-days-19" role="group" aria-label="تخصيص أيام العطلة">
                    {ALL_DAYS_OPTIONS.map((item) => {
                      const checked = customWeekendDays.includes(item.index);
                      return (
                        <label key={item.index} className="calculate-days-20">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => handleToggleCustomDay(item.index)}
                          />
                          <span>{item.label}</span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {includeTime && (
              <div className="calculate-days-5" style={{ marginTop: "14px", marginBottom: 0 }}>
                <div className="calculate-days-6">
                  <label htmlFor="ar-start-time" className="calculate-days-8">
                    وقت البداية (اختياري)
                  </label>
                  <input
                    id="ar-start-time"
                    type="time"
                    className="calculate-days-10"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                  />
                </div>
                <div className="calculate-days-6">
                  <label htmlFor="ar-end-time" className="calculate-days-8">
                    وقت النهاية (اختياري)
                  </label>
                  <input
                    id="ar-end-time"
                    type="time"
                    className="calculate-days-10"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                  />
                </div>
              </div>
            )}
          </div>

          {calculation && (
            <div aria-live="polite">
              {calculation.wasSwapped && (
                <div className="calculate-days-21">
                  تم ترتيب الفترة من الأقدم إلى الأحدث تلقائياً لأن تاريخ البداية كان أحدث من تاريخ النهاية.
                </div>
              )}

              <div className="calculate-days-22">
                <div className="calculate-days-23">
                  <div className="calculate-days-24">إجمالي الأيام</div>
                  <div className="calculate-days-25">
                    {formatNumber(calculation.totalDays)} يوم
                  </div>
                </div>

                <div className="calculate-days-23">
                  <div className="calculate-days-24">المدة التفصيلية</div>
                  <div className="calculate-days-25">
                    {formatNumber(calculation.ymd.years)} سنة،{" "}
                    {formatNumber(calculation.ymd.months)} شهر،{" "}
                    {formatNumber(calculation.ymd.days)} يوم
                  </div>
                </div>

                <div className="calculate-days-23">
                  <div className="calculate-days-24">الأسابيع والأيام المتبقية</div>
                  <div className="calculate-days-25">
                    {formatNumber(calculation.fullWeeks)} أسبوع،{" "}
                    {formatNumber(calculation.remainingDays)} يوم
                  </div>
                </div>
              </div>

              <div className="calculate-days-26">
                <div className="calculate-days-27">
                  <h2 className="calculate-days-28">أيام العمل والأسابيع وتحويلات الوقت</h2>
                  <div className="calculate-days-29">
                    <span className="calculate-days-30">الأسابيع الكاملة (عشرية)</span>
                    <span className="calculate-days-31">{calculation.decimalWeeks} أسبوع</span>
                  </div>
                  {excludeWeekends && (
                    <>
                      <div className="calculate-days-29">
                        <span className="calculate-days-30">أيام العمل الفعلية</span>
                        <span className="calculate-days-31">
                          {formatNumber(calculation.workingDaysCount)} يوم
                        </span>
                      </div>
                      <div className="calculate-days-29">
                        <span className="calculate-days-30">أيام العطلة الأسبوعية</span>
                        <span className="calculate-days-31">
                          {formatNumber(calculation.weekendDaysCount)} يوم
                        </span>
                      </div>
                    </>
                  )}
                  <div className="calculate-days-29">
                    <span className="calculate-days-30">إجمالي الساعات</span>
                    <span className="calculate-days-31">{calculation.totalHoursDisplay}</span>
                  </div>
                  <div className="calculate-days-29">
                    <span className="calculate-days-30">إجمالي الدقائق</span>
                    <span className="calculate-days-31">
                      {formatNumber(calculation.totalMinutes)}
                    </span>
                  </div>
                  <div className="calculate-days-29">
                    <span className="calculate-days-30">إجمالي الثواني</span>
                    <span className="calculate-days-31">
                      {formatNumber(calculation.totalSeconds)}
                    </span>
                  </div>
                </div>

                <div className="calculate-days-27">
                  <h2 className="calculate-days-28">تفاصيل التاريخين</h2>
                  <div className="calculate-days-29">
                    <span className="calculate-days-30">بداية الفترة</span>
                    <span className="calculate-days-31">
                      {formatDateInfo(calculation.first)}
                    </span>
                  </div>
                  <div className="calculate-days-29">
                    <span className="calculate-days-30">نهاية الفترة</span>
                    <span className="calculate-days-31">
                      {formatDateInfo(calculation.second)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="calculate-days-32">
                <button
                  type="button"
                  className="calculate-days-33"
                  onClick={handleCopyResult}
                >
                  نسخ النتيجة
                </button>
                <button
                  type="button"
                  className="calculate-days-34"
                  onClick={handleReset}
                >
                  إعادة ضبط
                </button>
                {copiedText && (
                  <span className="calculate-days-35" role="status">
                    {copiedText}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        <p className="calculate-days-36">
          تساعدك خدمة حساب عدد الأيام بين تاريخين على معرفة المدة الفاصلة بين أي تاريخين بدقة فورية دون أي تعقيد. بمجرد تحديد تاريخ البداية وتاريخ النهاية، تظهر النتائج مباشرة وتشمل مجموع الأيام والأسابيع والسنوات والأشهر وأيام العمل الفعلية.
        </p>
        <p className="calculate-days-36">
          يمكنك استخدام هذه الأداة المجانية في متابعة الجداول الزمنية للمشاريع، أو حساب مدة الإجازات والعقود، أو معرفة عدد الأيام المتبقية لمناسبة قادمة مع إمكانية إضافة يوم النهاية أو استبعاد عطلة نهاية الأسبوع حسب نظام بلدك.
        </p>
        <p className="calculate-days-36">
          كما تعرض النتائج تفاصيل كل تاريخ مثل اسم اليوم في الأسبوع ورقم الأسبوع وترتيب اليوم خلال السنة، إلى جانب تحويل المدة إلى ساعات ودقائق وثواني لتسهيل التخطيط اليومي الدقيق.
        </p>

        <figure className="calculate-days-37">
          <svg
            className="calculate-days-38"
            width="760"
            height="190"
            viewBox="0 0 760 190"
            role="img"
            aria-label="مخطط يوضح آلية حساب عدد الأيام بين تاريخين وأيام العمل والأسابيع"
          >
            <rect x="0" y="0" width="760" height="190" rx="10" fill="#ffffff" />
            <rect x="24" y="32" width="190" height="126" rx="8" fill="#ecfdf5" stroke="#0f766e" strokeWidth="2" />
            <text x="119" y="72" textAnchor="middle" fontSize="16" fontWeight="700" fill="#064e3b">
              تاريخ البداية
            </text>
            <text x="119" y="102" textAnchor="middle" fontSize="13" fill="#0f172a">
              تحديد نقطة الانطلاق
            </text>
            <text x="119" y="126" textAnchor="middle" fontSize="13" fill="#0f766e">
              + خيار اليوم أو الوقت
            </text>

            <line x1="214" y1="95" x2="285" y2="95" stroke="#0f766e" strokeWidth="2.5" />
            <polygon points="285,95 273,88 273,102" fill="#0f766e" />

            <rect x="285" y="32" width="190" height="126" rx="8" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2" />
            <text x="380" y="72" textAnchor="middle" fontSize="16" fontWeight="700" fill="#064e3b">
              تاريخ النهاية
            </text>
            <text x="380" y="102" textAnchor="middle" fontSize="13" fill="#0f172a">
              تحديد نهاية الفترة
            </text>
            <text x="380" y="126" textAnchor="middle" fontSize="13" fill="#0f766e">
              + تضمين أو عطلة أسبوعية
            </text>

            <line x1="475" y1="95" x2="546" y2="95" stroke="#0f766e" strokeWidth="2.5" />
            <polygon points="546,95 534,88 534,102" fill="#0f766e" />

            <rect x="546" y="32" width="190" height="126" rx="8" fill="#064e3b" />
            <text x="641" y="72" textAnchor="middle" fontSize="16" fontWeight="700" fill="#ffffff">
              النتيجة الفورية
            </text>
            <text x="641" y="102" textAnchor="middle" fontSize="13" fill="#ecfdf5">
              أيام • أسابيع • سنوات
            </text>
            <text x="641" y="126" textAnchor="middle" fontSize="13" fill="#a7f3d0">
              أيام العمل والساعات
            </text>
          </svg>
        </figure>

        <h2 className="calculate-days-39">كيفية استخدام الحاسبة خطوة بخطوة</h2>
        <p className="calculate-days-36">
          ابدأ باختيار تاريخ البداية وتاريخ النهاية من الحقول المخصصة، أو استخدم زر اليوم لإدراج التاريخ الحالي سريعاً دون كتابة يدوية. بمجرد اكتمال إدخال التاريخين، تظهر النتائج تلقائياً على الشاشة دون الحاجة للضغط على زر حساب.
        </p>
        <p className="calculate-days-36">
          يمكنك تخصيص الحساب عبر تفعيل تضمين تاريخ النهاية لإضافة يوم إضافي، أو اختيار نظام العطلة الأسبوعية المناسب لحساب أيام العمل والعطلات بدقة.
        </p>
        <p className="calculate-days-36">
          عند ظهور النتيجة يمكنك نسخ الملخص بنقرة واحدة عبر زر نسخ النتيجة، أو الضغط على زر إعادة ضبط لتفريغ الحقول والبدء بحساب جديد.
        </p>

        <h2 className="calculate-days-39">أبرز المزايا والخيارات المتقدمة</h2>
        <p className="calculate-days-36">
          تجمع الأداة بين السرعة والوضوح عبر عرض إجمالي الأيام والمدة التفصيلية بالسنوات والأشهر والأيام والأسابيع الكاملة والكسور العشرية للأسابيع في مكان واحد.
        </p>
        <p className="calculate-days-36">
          تدعم الأداة حساب أيام العمل مع خيارات جاهزة مثل الجمعة والسبت أو السبت والأحد أو عطلة مخصصة، بالإضافة إلى إمكانية إضافة الوقت لمعرفة الساعات والدقائق والثواني.
        </p>
        <p className="calculate-days-36">
          تعمل الصفحة بواجهة عربية واضحة عالية التباين ومتجاوبة مع مختلف الشاشات وتراعي معايير إمكانية الوصول لضمان سهولة الاستخدام للجميع.
        </p>

        <h2 className="calculate-days-39">حالات الاستخدام العملية اليومية</h2>
        <p className="calculate-days-36">
          يستفيد الموظفون ومديرو المشاريع من معرفة أيام العمل الفعلية بين تاريخين لتقدير مدة التنفيذ وتسليم المهام ضمن المواعيد المحددة.
        </p>
        <p className="calculate-days-36">
          كما يستخدمها المسافرون والطلاب والعائلات لحساب مدة الإقامة أو الفترة المتبقية حتى الاختبارات أو المناسبات العائلية والرحلات.
        </p>
        <p className="calculate-days-36">
          وفي الجوانب الإدارية والتنظيمية، تساعد معرفة عدد الأيام الدقيق في مراجعة فترات الاشتراك أو العقود أو متابعة التواريخ المهمة بوضوح.
        </p>

        <h2 className="calculate-days-39">دقة الحسابات والخصوصية وسرعة الأداء</h2>
        <p className="calculate-days-36">
          تعتمد الحسابات على معالجة تاريخية دقيقة تراعي اختلاف عدد أيام الأشهر والسنوات الكبيسة لتجنب الأخطاء الشائعة في الحساب اليدوي.
        </p>
        <p className="calculate-days-36">
          يتم تنفيذ العمليات محلياً داخل المتصفح مما يمنح استجابة فورية وخفيفة دون تحميل إضافي أو تعقيد، مع الحفاظ على خصوصية تواريخك المدخلة.
        </p>
        <p className="calculate-days-36">
          تساعد هذه البساطة والسرعة على إنجاز الحسابات اليومية بسرعة سواء كنت على الهاتف المحمول أو جهاز الكمبيوتر.
        </p>

        <div className="maintenance-1">
          <p>
            قد تجد هذه الأدوات والأدلة مفيدة أيضاً:
          </p>

          <p
            dangerouslySetInnerHTML={{
              __html: relatedLinksHtml,
            }}
          />
        </div>

        <div className="calculate-days-40">
          <h2 className="calculate-days-41">الأسئلة الشائعة حول حساب عدد الأيام بين تاريخين</h2>

          {arDaysBetweenDatesCalculatorFaqs.map((faq, idx) => {
            const isOpen = openFaqIndices.includes(idx);
            const panelId = `ar-faq-panel-${idx}`;
            return (
              <div key={faq.question} className="calculate-days-42">
                <h3 className="calculate-days-43">
                  <button
                    type="button"
                    className="calculate-days-44"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleFaq(idx)}
                  >
                    <span>{faq.question}</span>
                    <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && (
                  <div id={panelId} className="calculate-days-45">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
