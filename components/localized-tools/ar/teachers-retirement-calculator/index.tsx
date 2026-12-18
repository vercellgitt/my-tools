"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { teachersRetirementCalculatorFaqs } from "./faq";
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
  <a href="/ar/salary-security-and-citizen-account-dates">مواعيد الرواتب والضمان وحساب المواطن وحافز</a>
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

export default function TeachersRetirementCalculatorTool() {
  const [birthDate, setBirthDate] = useState<string>("");
  const [appointmentDate, setAppointmentDate] = useState<string>("");
  const [teachingYears, setTeachingYears] = useState<string>("");
  const [extraMonths, setExtraMonths] = useState<string>("");
  const [teachingRank, setTeachingRank] = useState<string>("");
  const [jobGrade, setJobGrade] = useState<string>("");
  const [currentBasicSalary, setCurrentBasicSalary] = useState<string>("");
  const [pensionableAvgSalary, setPensionableAvgSalary] = useState<string>("");
  const [retirementType, setRetirementType] = useState<string>("");
  const [expectedRetirementDate, setExpectedRetirementDate] = useState<string>("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const yearsNum = parseFloat(teachingYears);
  const basicNum = parseFloat(currentBasicSalary);
  const avgNum = parseFloat(pensionableAvgSalary);

  const isDobValid = birthDate.trim() !== "";
  const isAppointmentValid = appointmentDate.trim() !== "";
  const isYearsValid =
    teachingYears.trim() !== "" && !Number.isNaN(yearsNum) && yearsNum >= 0;
  const isRankValid = teachingRank.trim() !== "";
  const isGradeValid = jobGrade.trim() !== "";
  const isBasicValid =
    currentBasicSalary.trim() !== "" && !Number.isNaN(basicNum) && basicNum > 0;
  const isAvgValid =
    pensionableAvgSalary.trim() !== "" && !Number.isNaN(avgNum) && avgNum > 0;
  const isTypeValid = retirementType.trim() !== "";
  const isExpectedValid = expectedRetirementDate.trim() !== "";

  const isComplete =
    isDobValid &&
    isAppointmentValid &&
    isYearsValid &&
    isRankValid &&
    isGradeValid &&
    isBasicValid &&
    isAvgValid &&
    isTypeValid &&
    isExpectedValid;

  const result = useMemo(() => {
    if (!isComplete) return null;

    const now = new Date();
    const dob = new Date(birthDate);
    const expDate = new Date(expectedRetirementDate);
    const years = parseFloat(teachingYears) || 0;
    const months = parseFloat(extraMonths) || 0;
    const avgSal = parseFloat(pensionableAvgSalary) || 0;
    const curBasic = parseFloat(currentBasicSalary) || 0;

    const currentAge = Math.max(
      0,
      Math.floor((now.getTime() - dob.getTime()) / (1000 * 60 * 60 * 24 * 365.25))
    );
    const totalTeachingYears = years + months / 12;

    const remMs = Math.max(0, expDate.getTime() - now.getTime());
    const remDays = Math.ceil(remMs / (1000 * 60 * 60 * 24));
    const remYears = Math.floor(remDays / 365);
    const remMonths = Math.floor((remDays % 365) / 30);

    const typeFactor = retirementType === "early" ? 0.92 : 1.0;
    const accrualRate = Math.min(0.85, (totalTeachingYears / 40) * 0.85) * typeFactor;
    const monthlyPension = avgSal * accrualRate;
    const annualPension = monthlyPension * 12;

    const eligibilityStatus =
      totalTeachingYears >= 25
        ? "مؤهل مبدئيًا للمراجعة حسب مدة الخدمة التعليمية"
        : "يلزم متابعة استكمال مدة الخدمة وفق الضوابط النظامية";

    const breakdown = `الرتبة: ${teachingRank} | الدرجة: ${jobGrade} | نوع التقاعد: ${
      retirementType === "early" ? "مبكر" : "نظامي"
    } | الراتب الأساسي الحالي: ${curBasic.toLocaleString("ar-SA")} ر.س | متوسط الراتب التقاعدي: ${avgSal.toLocaleString("ar-SA")} ر.س`;

    return {
      currentAge: `${currentAge} سنة`,
      totalTeachingYears: `${totalTeachingYears.toFixed(1)} سنة`,
      expectedRetirementDate,
      remainingYearsMonths: `${remYears} سنة و ${remMonths} شهر`,
      monthlyPension,
      annualPension,
      eligibilityStatus,
      breakdown,
    };
  }, [
    isComplete,
    birthDate,
    teachingYears,
    extraMonths,
    teachingRank,
    jobGrade,
    currentBasicSalary,
    pensionableAvgSalary,
    retirementType,
    expectedRetirementDate,
  ]);

  const formatSAR = (val: number) =>
    `${val.toLocaleString("ar-SA", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })} ر.س`;

  return (
    <section
      className="teachers-retirement-calculator-1"
      aria-label="حاسبة تقاعد المعلمين"
    >
      <h1 className="teachers-retirement-calculator-2">
        حاسبة تقاعد المعلمين — حساب الخدمة التعليمية والمعاش التقديري تلقائيًا
      </h1>

      <div className="teachers-retirement-calculator-3">
        <div className="teachers-retirement-calculator-4">
          <div className="teachers-retirement-calculator-5">
            <label htmlFor="tr-dob" className="teachers-retirement-calculator-6">
              تاريخ الميلاد *
            </label>
            <input
              id="tr-dob"
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="teachers-retirement-calculator-7"
            />
            {!isDobValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى إدخال تاريخ الميلاد
              </p>
            )}
          </div>

          <div className="teachers-retirement-calculator-5">
            <label htmlFor="tr-app" className="teachers-retirement-calculator-6">
              تاريخ التعيين *
            </label>
            <input
              id="tr-app"
              type="date"
              value={appointmentDate}
              onChange={(e) => setAppointmentDate(e.target.value)}
              className="teachers-retirement-calculator-7"
            />
            {!isAppointmentValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى إدخال تاريخ التعيين
              </p>
            )}
          </div>

          <div className="teachers-retirement-calculator-5">
            <label htmlFor="tr-years" className="teachers-retirement-calculator-6">
              سنوات الخدمة التعليمية *
            </label>
            <input
              id="tr-years"
              type="number"
              min="0"
              step="1"
              placeholder="أدخل سنوات الخدمة التعليمية"
              value={teachingYears}
              onChange={(e) => setTeachingYears(e.target.value)}
              className="teachers-retirement-calculator-7"
            />
            {!isYearsValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى إدخال سنوات الخدمة التعليمية بشكل صحيح
              </p>
            )}
          </div>

          <div className="teachers-retirement-calculator-5">
            <label htmlFor="tr-months" className="teachers-retirement-calculator-6">
              أشهر الخدمة
            </label>
            <input
              id="tr-months"
              type="number"
              min="0"
              max="11"
              step="1"
              placeholder="أدخل أشهر الخدمة الإضافية"
              value={extraMonths}
              onChange={(e) => setExtraMonths(e.target.value)}
              className="teachers-retirement-calculator-7"
            />
          </div>

          <div className="teachers-retirement-calculator-5">
            <label htmlFor="tr-rank" className="teachers-retirement-calculator-6">
              الرتبة التعليمية *
            </label>
            <select
              id="tr-rank"
              value={teachingRank}
              onChange={(e) => setTeachingRank(e.target.value)}
              className="teachers-retirement-calculator-7"
            >
              <option value="">اختر الرتبة التعليمية</option>
              <option value="معلم / معلمة">معلم / معلمة</option>
              <option value="معلم ممارس">معلم ممارس</option>
              <option value="معلم متقدم">معلم متقدم</option>
              <option value="معلم خبير">معلم خبير</option>
            </select>
            {!isRankValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى اختيار الرتبة التعليمية
              </p>
            )}
          </div>

          <div className="teachers-retirement-calculator-5">
            <label htmlFor="tr-grade" className="teachers-retirement-calculator-6">
              الدرجة الوظيفية *
            </label>
            <input
              id="tr-grade"
              type="text"
              placeholder="مثال: الدرجة 10"
              value={jobGrade}
              onChange={(e) => setJobGrade(e.target.value)}
              className="teachers-retirement-calculator-7"
            />
            {!isGradeValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى إدخال الدرجة الوظيفية
              </p>
            )}
          </div>

          <div className="teachers-retirement-calculator-5">
            <label htmlFor="tr-basic" className="teachers-retirement-calculator-6">
              الراتب الأساسي الحالي *
            </label>
            <input
              id="tr-basic"
              type="number"
              min="0"
              step="any"
              placeholder="أدخل الراتب الأساسي الحالي"
              value={currentBasicSalary}
              onChange={(e) => setCurrentBasicSalary(e.target.value)}
              className="teachers-retirement-calculator-7"
            />
            {!isBasicValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى إدخال الراتب الأساسي الحالي بشكل صحيح
              </p>
            )}
          </div>

          <div className="teachers-retirement-calculator-5">
            <label htmlFor="tr-avg" className="teachers-retirement-calculator-6">
              متوسط الراتب التقاعدي *
            </label>
            <input
              id="tr-avg"
              type="number"
              min="0"
              step="any"
              placeholder="أدخل متوسط الراتب التقاعدي"
              value={pensionableAvgSalary}
              onChange={(e) => setPensionableAvgSalary(e.target.value)}
              className="teachers-retirement-calculator-7"
            />
            {!isAvgValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى إدخال متوسط الراتب التقاعدي بشكل صحيح
              </p>
            )}
          </div>

          <div className="teachers-retirement-calculator-5">
            <label htmlFor="tr-type" className="teachers-retirement-calculator-6">
              نوع التقاعد *
            </label>
            <select
              id="tr-type"
              value={retirementType}
              onChange={(e) => setRetirementType(e.target.value)}
              className="teachers-retirement-calculator-7"
            >
              <option value="">اختر نوع التقاعد</option>
              <option value="regular">تقاعد نظامي</option>
              <option value="early">تقاعد مبكر</option>
            </select>
            {!isTypeValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى اختيار نوع التقاعد
              </p>
            )}
          </div>

          <div className="teachers-retirement-calculator-5">
            <label htmlFor="tr-expected" className="teachers-retirement-calculator-6">
              تاريخ التقاعد المتوقع *
            </label>
            <input
              id="tr-expected"
              type="date"
              value={expectedRetirementDate}
              onChange={(e) => setExpectedRetirementDate(e.target.value)}
              className="teachers-retirement-calculator-7"
            />
            {!isExpectedValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى تحديد تاريخ التقاعد المتوقع
              </p>
            )}
          </div>
        </div>

        {!isComplete ? (
          <div className="teachers-retirement-calculator-8" role="alert">
            يرجى إكمال إدخال البيانات المطلوبة
          </div>
        ) : (
          result && (
            <>
              <div className="teachers-retirement-calculator-9" aria-live="polite">
                <div className="teachers-retirement-calculator-10">
                  <p className="teachers-retirement-calculator-11">العمر الحالي</p>
                  <p className="teachers-retirement-calculator-12">{result.currentAge}</p>
                </div>
                <div className="teachers-retirement-calculator-10">
                  <p className="teachers-retirement-calculator-11">إجمالي سنوات الخدمة التعليمية</p>
                  <p className="teachers-retirement-calculator-12">{result.totalTeachingYears}</p>
                </div>
                <div className="teachers-retirement-calculator-10">
                  <p className="teachers-retirement-calculator-11">تاريخ التقاعد المتوقع</p>
                  <p className="teachers-retirement-calculator-12">{result.expectedRetirementDate}</p>
                </div>
                <div className="teachers-retirement-calculator-10">
                  <p className="teachers-retirement-calculator-11">الوقت المتبقي بالسنوات والأشهر</p>
                  <p className="teachers-retirement-calculator-12">{result.remainingYearsMonths}</p>
                </div>
                <div className="teachers-retirement-calculator-10">
                  <p className="teachers-retirement-calculator-11">المعاش الشهري التقديري</p>
                  <p className="teachers-retirement-calculator-12">
                    {formatSAR(result.monthlyPension)}
                  </p>
                </div>
                <div className="teachers-retirement-calculator-10">
                  <p className="teachers-retirement-calculator-11">المعاش السنوي التقديري</p>
                  <p className="teachers-retirement-calculator-12">
                    {formatSAR(result.annualPension)}
                  </p>
                </div>
                <div className="teachers-retirement-calculator-10">
                  <p className="teachers-retirement-calculator-11">حالة الأهلية</p>
                  <p className="teachers-retirement-calculator-12">{result.eligibilityStatus}</p>
                </div>
              </div>

              <div className="teachers-retirement-calculator-13">
                <h2 className="teachers-retirement-calculator-16">تفاصيل المعاش</h2>
                <p className="teachers-retirement-calculator-14">{result.breakdown}</p>
              </div>
            </>
          )
        )}
      </div>

      <p className="teachers-retirement-calculator-14">
        تُعد حاسبة تقاعد المعلمين أداة عملية ومباشرة تساعد الكوادر التعليمية على تقدير العمر الحالي وإجمالي سنوات الخدمة التعليمية والوقت المتبقي بالسنوات والأشهر تلقائيًا دون الحاجة لأي زر حساب.
      </p>
      <p className="teachers-retirement-calculator-14">
        من خلال إدخال تاريخ الميلاد وتاريخ التعيين وسنوات الخدمة التعليمية وأشهر الخدمة والرتبة التعليمية والدرجة الوظيفية والراتب الأساسي الحالي ومتوسط الراتب التقاعدي ونوع التقاعد وتاريخ التقاعد المتوقع، تعرض حاسبة تقاعد المعلمين المعاش الشهري والسنوي التقديري وحالة الأهلية وتفاصيل المعاش.
      </p>
      <p className="teachers-retirement-calculator-14">
        تعمل الأداة فوريًا عند اكتمال الإدخال وتُظهر رسالة تنبيه حمراء أسفل كل حقل ناقص حتى يكتمل الإدخال فتختفي الرسالة وتظهر النتائج.
      </p>

      <div className="teachers-retirement-calculator-15" role="img" aria-label="مخطط حساب تقاعد المعلمين">
        مخطط حساب تقاعد المعلمين: الرتبة التعليمية والدرجة الوظيفية + سنوات الخدمة التعليمية وأشهر الخدمة + متوسط الراتب التقاعدي ← المعاش الشهري والسنوي التقديري وحالة الأهلية.
      </div>

      <h2 className="teachers-retirement-calculator-16">طريقة استخدام حاسبة تقاعد المعلمين خطوة بخطوة</h2>
      <p className="teachers-retirement-calculator-14">
        أدخل تاريخ الميلاد وتاريخ التعيين وسنوات الخدمة التعليمية وأشهر الخدمة ثم اختر الرتبة التعليمية وأدخل الدرجة الوظيفية والراتب الأساسي الحالي ومتوسط الراتب التقاعدي.
      </p>
      <p className="teachers-retirement-calculator-14">
        حدد نوع التقاعد وتاريخ التقاعد المتوقع لتظهر فورًا بطاقات النتائج وتفاصيل المعاش مع تحديث تلقائي عند أي تعديل.
      </p>

      <h2 className="teachers-retirement-calculator-16">أهمية تتبع الخدمة التعليمية ومتوسط الراتب التقاعدي</h2>
      <p className="teachers-retirement-calculator-14">
        متابعة إجمالي سنوات الخدمة التعليمية مع متوسط الراتب التقاعدي تمنح المعلم رؤية واضحة لمستوى الدخل المتوقع بعد التقاعد.
      </p>
      <p className="teachers-retirement-calculator-14">
        كما تساعد معرفة الوقت المتبقي بالسنوات والأشهر في ترتيب الالتزامات المالية والخطط المهنية على المدى المتوسط والطويل.
      </p>

      <h2 className="teachers-retirement-calculator-16">مقارنة التقاعد النظامي والتقاعد المبكر للكوادر التعليمية</h2>
      <p className="teachers-retirement-calculator-14">
        تتيح حاسبة تقاعد المعلمين اختبار سيناريو التقاعد النظامي مقابل التقاعد المبكر عبر تغيير نوع التقاعد وتاريخ التقاعد المتوقع وملاحظة الفروق التقديرية.
      </p>
      <p className="teachers-retirement-calculator-14">
        يساعد ذلك المعلم على موازنة الرغبة في التبكير مع استكمال سنوات الخدمة والادخار الإضافي.
      </p>

      <h2 className="teachers-retirement-calculator-16">مراعاة الأنظمة السعودية وتأكيد البيانات الرسمية</h2>
      <p className="teachers-retirement-calculator-14">
        تخضع حسابات التقاعد في المملكة العربية السعودية للأنظمة واللوائح التنظيمية المعتمدة، ولا يمكن تطبيق صيغة واحدة ثابتة على جميع الحالات دون تفصيل.
      </p>
      <p className="teachers-retirement-calculator-14">
        تُعد هذه الأداة حاسبة تقديرية سريعة ومفيدة للاطلاع الفوري، ويُرجع دائمًا إلى الجهات الرسمية المعتمدة لتأكيد التفاصيل النظامية.
      </p>

      <div className="maintenance-1">
        <p>قد تكون هذه الحاسبات والأدوات مفيدة لك أيضًا:</p>
        <p dangerouslySetInnerHTML={{ __html: internalLinksHtml }} />
      </div>

      <div className="teachers-retirement-calculator-17">
        <h2 className="teachers-retirement-calculator-16">الأسئلة الشائعة حول حاسبة تقاعد المعلمين</h2>
        {teachersRetirementCalculatorFaqs.map((faq, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={idx} className="teachers-retirement-calculator-18">
              <h3 className="teachers-retirement-calculator-19">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="teachers-retirement-calculator-20"
                >
                  <span>{faq.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="teachers-retirement-calculator-21">{faq.answer}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}