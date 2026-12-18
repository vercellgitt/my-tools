"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { paymentDatesCalendarFaqs } from "./faq";
import "./style.css";

const inlineErrorStyle: React.CSSProperties = {
  color: "#dc2626",
  fontSize: "0.86rem",
  fontWeight: 700,
  marginTop: "4px",
  lineHeight: 1.5,
};

const internalLinksHtml = DOMPurify.sanitize(`
  <a href="/ar/salary-calculator">حاسبة الراتب</a>
  <a href="/ar/early-retirement-calculator">حاسبة التقاعد المبكر</a>
  <a href="/ar/teachers-retirement-calculator">حاسبة تقاعد المعلمين</a>
  <a href="/ar/age-calculator">حاسبة العمر</a>
  <a href="/ar/tahwil-al-suwar-ila-pdf">تحويل الصور إلى PDF</a>
  <a href="/ar/convert-pdf-to-images">تحويل PDF إلى صور</a>
  <a href="/ar/calculate-body-mass">حاسبة مؤشر كتلة الجسم</a>
  <a href="/ar/ideal-weight-calculator">حاسبة الوزن المثالي</a>
  <a href="/ar/calorie-calculator">حاسبة السعرات الحرارية</a>
  <a href="/ar/protein-carbs-fat-calculator">حاسبة البروتين والكربوهيدرات والدهون</a>
  <a href="/ar/body-fat-calculator">حاسبة نسبة الدهون في الجسم</a>
  <a href="/ar/healthy-diet-plan-generator">مولد خطة النظام الغذائي الصحي</a>
  <a href="/ar/days-between-dates-calculator">حاسبة الأيام بين تاريخين</a>
`);

const MONTH_NAMES = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];

export default function SaudiPaymentDatesCalendarTool() {
  const [paymentType, setPaymentType] = useState<string>("");
  const [month, setMonth] = useState<string>("");
  const [year, setYear] = useState<string>("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const m = parseInt(month, 10);
  const y = parseInt(year, 10);

  const isTypeValid = paymentType.trim() !== "";
  const isMonthValid = !Number.isNaN(m) && m >= 1 && m <= 12;
  const isYearValid = !Number.isNaN(y) && y >= 2020 && y <= 2035;

  const isComplete = isTypeValid && isMonthValid && isYearValid;

  const scheduleData = useMemo(() => {
    if (!isComplete) return null;

    const mIdx = parseInt(month, 10) - 1;
    const yr = parseInt(year, 10);

    const makeDateStr = (day: number) => {
      const d = new Date(yr, mIdx, day);
      return d.toISOString().split("T")[0];
    };

    const salaryDate = makeDateStr(27);
    const securityDate = makeDateStr(1);
    const citizenDate = makeDateStr(10);
    const hafizDate = makeDateStr(5);

    const selectedDateMap: Record<string, string> = {
      government_salaries: salaryDate,
      social_security: securityDate,
      citizen_account: citizenDate,
      hafiz: hafizDate,
    };

    const activeDateStr = selectedDateMap[paymentType] || salaryDate;
    const targetDate = new Date(activeDateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    targetDate.setHours(0, 0, 0, 0);

    const diffDays = Math.ceil(
      (targetDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );
    const statusLabel = diffDays >= 0 ? "قادم (تقديري/مجدول)" : "تم الصرف / منقضٍ";
    const daysRemainingLabel = diffDays >= 0 ? `${diffDays} يوم` : "0 يوم (منقضٍ)";

    const annualCalendar = MONTH_NAMES.map((name, idx) => ({
      monthName: name,
      salary: `${yr}-${String(idx + 1).padStart(2, "0")}-27`,
      security: `${yr}-${String(idx + 1).padStart(2, "0")}-01`,
      citizen: `${yr}-${String(idx + 1).padStart(2, "0")}-10`,
      hafiz: `${yr}-${String(idx + 1).padStart(2, "0")}-05`,
    }));

    return {
      monthLabel: `${MONTH_NAMES[mIdx]} ${yr}`,
      salaryDate,
      securityDate,
      citizenDate,
      hafizDate,
      daysRemainingLabel,
      statusLabel,
      annualCalendar,
    };
  }, [isComplete, paymentType, month, year]);

  return (
    <section
      className="salary-security-and-citizen-account-dates-1"
      aria-label="مواعيد الرواتب والضمان وحساب المواطن وحافز"
    >
      <h1 className="salary-security-and-citizen-account-dates-2">
        مواعيد الرواتب والضمان وحساب المواطن وحافز — التقويم الشهري والسنوي لمواعيد الصرف
      </h1>

      <div className="salary-security-and-citizen-account-dates-3">
        <div className="salary-security-and-citizen-account-dates-4">
          <div className="salary-security-and-citizen-account-dates-5">
            <label
              htmlFor="pd-type"
              className="salary-security-and-citizen-account-dates-6"
            >
              نوع الاستحقاق *
            </label>
            <select
              id="pd-type"
              value={paymentType}
              onChange={(e) => setPaymentType(e.target.value)}
              className="salary-security-and-citizen-account-dates-7"
            >
              <option value="">اختر نوع الاستحقاق</option>
              <option value="government_salaries">الرواتب الحكومية</option>
              <option value="social_security">الضمان الاجتماعي</option>
              <option value="citizen_account">حساب المواطن</option>
              <option value="hafiz">حافز</option>
            </select>
            {!isTypeValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى اختيار نوع الاستحقاق
              </p>
            )}
          </div>

          <div className="salary-security-and-citizen-account-dates-5">
            <label
              htmlFor="pd-month"
              className="salary-security-and-citizen-account-dates-6"
            >
              الشهر *
            </label>
            <select
              id="pd-month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="salary-security-and-citizen-account-dates-7"
            >
              <option value="">اختر الشهر</option>
              {MONTH_NAMES.map((mName, i) => (
                <option key={mName} value={String(i + 1)}>
                  {mName}
                </option>
              ))}
            </select>
            {!isMonthValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى اختيار الشهر
              </p>
            )}
          </div>

          <div className="salary-security-and-citizen-account-dates-5">
            <label
              htmlFor="pd-year"
              className="salary-security-and-citizen-account-dates-6"
            >
              السنة *
            </label>
            <input
              id="pd-year"
              type="number"
              min="2020"
              max="2035"
              step="1"
              placeholder="مثال: 2026"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="salary-security-and-citizen-account-dates-7"
            />
            {!isYearValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى إدخال سنة صحيحة بين 2020 و 2035
              </p>
            )}
          </div>
        </div>

        {!isComplete ? (
          <div className="salary-security-and-citizen-account-dates-8" role="alert">
            يرجى إكمال إدخال البيانات المطلوبة
          </div>
        ) : (
          scheduleData && (
            <>
              <div
                className="salary-security-and-citizen-account-dates-9"
                aria-live="polite"
              >
                <div className="salary-security-and-citizen-account-dates-10">
                  <p className="salary-security-and-citizen-account-dates-11">
                    تاريخ صرف الرواتب
                  </p>
                  <p className="salary-security-and-citizen-account-dates-12">
                    {scheduleData.salaryDate}
                  </p>
                </div>
                <div className="salary-security-and-citizen-account-dates-10">
                  <p className="salary-security-and-citizen-account-dates-11">
                    تاريخ صرف الضمان
                  </p>
                  <p className="salary-security-and-citizen-account-dates-12">
                    {scheduleData.securityDate}
                  </p>
                </div>
                <div className="salary-security-and-citizen-account-dates-10">
                  <p className="salary-security-and-citizen-account-dates-11">
                    تاريخ صرف حساب المواطن
                  </p>
                  <p className="salary-security-and-citizen-account-dates-12">
                    {scheduleData.citizenDate}
                  </p>
                </div>
                <div className="salary-security-and-citizen-account-dates-10">
                  <p className="salary-security-and-citizen-account-dates-11">
                    تاريخ صرف حافز
                  </p>
                  <p className="salary-security-and-citizen-account-dates-12">
                    {scheduleData.hafizDate}
                  </p>
                </div>
                <div className="salary-security-and-citizen-account-dates-10">
                  <p className="salary-security-and-citizen-account-dates-11">
                    الأيام المتبقية للصرف
                  </p>
                  <p className="salary-security-and-citizen-account-dates-12">
                    {scheduleData.daysRemainingLabel}
                  </p>
                </div>
                <div className="salary-security-and-citizen-account-dates-10">
                  <p className="salary-security-and-citizen-account-dates-11">
                    حالة الصرف
                  </p>
                  <p className="salary-security-and-citizen-account-dates-12">
                    {scheduleData.statusLabel}
                  </p>
                </div>
              </div>

              <div className="salary-security-and-citizen-account-dates-13">
                <h2 className="salary-security-and-citizen-account-dates-17">
                  جدول مواعيد الصرف الشهري ({scheduleData.monthLabel})
                </h2>
                <table className="salary-security-and-citizen-account-dates-14">
                  <thead>
                    <tr>
                      <th>الاستحقاق</th>
                      <th>الموعد المجدول / المرجعي</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>الرواتب الحكومية</td>
                      <td>{scheduleData.salaryDate}</td>
                    </tr>
                    <tr>
                      <td>الضمان الاجتماعي</td>
                      <td>{scheduleData.securityDate}</td>
                    </tr>
                    <tr>
                      <td>حساب المواطن</td>
                      <td>{scheduleData.citizenDate}</td>
                    </tr>
                    <tr>
                      <td>حافز</td>
                      <td>{scheduleData.hafizDate}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="salary-security-and-citizen-account-dates-13">
                <h2 className="salary-security-and-citizen-account-dates-17">
                  التقويم السنوي لمواعيد الصرف ({year})
                </h2>
                <table className="salary-security-and-citizen-account-dates-14">
                  <thead>
                    <tr>
                      <th>الشهر</th>
                      <th>الرواتب</th>
                      <th>الضمان</th>
                      <th>حساب المواطن</th>
                      <th>حافز</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scheduleData.annualCalendar.map((row) => (
                      <tr key={row.monthName}>
                        <td>{row.monthName}</td>
                        <td>{row.salary}</td>
                        <td>{row.security}</td>
                        <td>{row.citizen}</td>
                        <td>{row.hafiz}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )
        )}
      </div>

      <p className="salary-security-and-citizen-account-dates-15">
        تجمع صفحة مواعيد الرواتب والضمان وحساب المواطن وحافز متابعة مواعيد الصرف الشهرية والسنوية في مكان واحد واضح وسريع دون الحاجة لأي زر حساب. بمجرد تحديد نوع الاستحقاق والشهر والسنة تظهر مواعيد الرواتب والضمان وحساب المواطن وحافز تلقائيًا مع الأيام المتبقية للصرف وحالة الصرف.
      </p>
      <p className="salary-security-and-citizen-account-dates-15">
        كما تتيح لك الأداة استعراض جدول مواعيد الصرف الشهري والتقويم السنوي لمواعيد الصرف لمساعدتك على تنظيم ميزانيتك ومتابعة مواعيد الرواتب وحافز وحساب المواطن والضمان الاجتماعي بسهولة.
      </p>
      <p className="salary-security-and-citizen-account-dates-15">
        عند نقص البيانات تظهر رسالة تنبيه حمراء أسفل كل حقل غير مكتمل حتى يكتمل الاختيار، مع ضرورة مراجعة الإعلانات الرسمية المعتمدة لتأكيد المواعيد النهائية.
      </p>

      <div
        className="salary-security-and-citizen-account-dates-16"
        role="img"
        aria-label="مخطط متابعة مواعيد الصرف الشهرية والسنوية"
      >
        مخطط متابعة الصرف: اختيار نوع الاستحقاق + الشهر + السنة ← عرض تاريخ صرف الرواتب والضمان وحساب المواطن وحافز والأيام المتبقية وحالة الصرف والجدول الشهري والتقويم السنوي.
      </div>

      <h2 className="salary-security-and-citizen-account-dates-17">
        كيفية متابعة مواعيد الرواتب والضمان وحساب المواطن وحافز
      </h2>
      <p className="salary-security-and-citizen-account-dates-15">
        اختر نوع الاستحقاق من القائمة ثم حدد الشهر والسنة لتظهر مواعيد الرواتب والضمان وحساب المواطن وحافز والأيام المتبقية للصرف تلقائيًا.
      </p>
      <p className="salary-security-and-citizen-account-dates-15">
        يمكنك الانتقال بين الأشهر أو السنوات لمقارنة التواريخ في جدول مواعيد الصرف الشهري والتقويم السنوي لمواعيد الصرف.
      </p>

      <h2 className="salary-security-and-citizen-account-dates-17">
        أهمية الجدول الشهري والتقويم السنوي لمواعيد الصرف
      </h2>
      <p className="salary-security-and-citizen-account-dates-15">
        يساعد جدول مواعيد الصرف الشهري على ترتيب المصروفات الشهرية والالتزامات المالية بناءً على مواعيد الرواتب وحافز وحساب المواطن والضمان.
      </p>
      <p className="salary-security-and-citizen-account-dates-15">
        ويمنح التقويم السنوي لمواعيد الصرف رؤية طويلة المدى تساعد الأفراد والأسر على التخطيط المالي خلال العام كاملًا.
      </p>

      <h2 className="salary-security-and-citizen-account-dates-17">
        تنظيم الميزانية مع معرفة الأيام المتبقية للصرف وحالة الصرف
      </h2>
      <p className="salary-security-and-citizen-account-dates-15">
        توضيح الأيام المتبقية للصرف وحالة الصرف يسهل متابعة المواعيد القادمة وتجنب الارتباك حول المواعيد التي تم صرفها.
      </p>
      <p className="salary-security-and-citizen-account-dates-15">
        تعمل الأداة بالكامل داخل المتصفح بسرعة عالية دون أي تأخير عند تغيير الشهر أو نوع الاستحقاق.
      </p>

      <h2 className="salary-security-and-citizen-account-dates-17">
        تنويه حول الإعلانات الرسمية وتأكيد مواعيد الصرف
      </h2>
      <p className="salary-security-and-citizen-account-dates-15">
        تُعرض الجداول والمواعيد في هذه الصفحة لأغراض تنظيمية وإرشادية، وقد تتغير المواعيد الفعلية بقرارات رسمية أو عطلات نهاية الأسبوع.
      </p>
      <p className="salary-security-and-citizen-account-dates-15">
        يُرجى دائمًا الرجوع إلى الإعلانات الرسمية الصادرة عن الجهات المختصة في المملكة العربية السعودية لاعتماد الموعد النهائي للصرف.
      </p>

      <div className="maintenance-1">
        <p>قد تكون هذه الحاسبات والأدوات مفيدة لك أيضًا:</p>
        <p dangerouslySetInnerHTML={{ __html: internalLinksHtml }} />
      </div>

      <div className="salary-security-and-citizen-account-dates-18">
        <h2 className="salary-security-and-citizen-account-dates-17">
          الأسئلة الشائعة حول مواعيد الرواتب والضمان وحساب المواطن وحافز
        </h2>
        {paymentDatesCalendarFaqs.map((faq, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={idx} className="salary-security-and-citizen-account-dates-19">
              <h3 className="salary-security-and-citizen-account-dates-20">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="salary-security-and-citizen-account-dates-21"
                >
                  <span>{faq.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="salary-security-and-citizen-account-dates-22">{faq.answer}</div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}