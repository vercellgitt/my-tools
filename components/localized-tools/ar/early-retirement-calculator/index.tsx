"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { earlyRetirementCalculatorFaqs } from "./faq";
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
  <a href="/ar/teachers-retirement-calculator">حاسبة تقاعد المعلمين</a>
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

export default function EarlyRetirementCalculatorTool() {
  const [birthDate, setBirthDate] = useState<string>("");
  const [gender, setGender] = useState<string>("");
  const [startWorkDate, setStartWorkDate] = useState<string>("");
  const [serviceYears, setServiceYears] = useState<string>("");
  const [extraMonths, setExtraMonths] = useState<string>("");
  const [basicSalary, setBasicSalary] = useState<string>("");
  const [pensionableAvgSalary, setPensionableAvgSalary] = useState<string>("");
  const [retirementScheme, setRetirementScheme] = useState<string>("");
  const [expectedRetirementDate, setExpectedRetirementDate] = useState<string>("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const yearsNum = parseFloat(serviceYears);
  const salaryNum = parseFloat(basicSalary);
  const avgNum = parseFloat(pensionableAvgSalary);

  const isDobValid = birthDate.trim() !== "";
  const isGenderValid = gender.trim() !== "";
  const isStartValid = startWorkDate.trim() !== "";
  const isYearsValid =
    serviceYears.trim() !== "" && !Number.isNaN(yearsNum) && yearsNum >= 0;
  const isBasicValid =
    basicSalary.trim() !== "" && !Number.isNaN(salaryNum) && salaryNum > 0;
  const isAvgValid =
    pensionableAvgSalary.trim() !== "" && !Number.isNaN(avgNum) && avgNum > 0;
  const isSchemeValid = retirementScheme.trim() !== "";
  const isExpectedValid = expectedRetirementDate.trim() !== "";

  const isComplete =
    isDobValid &&
    isGenderValid &&
    isStartValid &&
    isYearsValid &&
    isBasicValid &&
    isAvgValid &&
    isSchemeValid &&
    isExpectedValid;

  const result = useMemo(() => {
    if (!isComplete) return null;

    const now = new Date();
    const dob = new Date(birthDate);
    const expDate = new Date(expectedRetirementDate);
    const years = parseFloat(serviceYears) || 0;
    const months = parseFloat(extraMonths) || 0;
    const avgSal = parseFloat(pensionableAvgSalary) || 0;

    const ageDiffMs = now.getTime() - dob.getTime();
    const currentAgeYears = Math.max(
      0,
      Math.floor(ageDiffMs / (1000 * 60 * 60 * 24 * 365.25))
    );

    const totalServiceYears = years + months / 12;
    const retAgeDiffMs = expDate.getTime() - dob.getTime();
    const ageAtRetirement = Math.max(
      currentAgeYears,
      Math.floor(retAgeDiffMs / (1000 * 60 * 60 * 24 * 365.25))
    );

    const remainingMs = Math.max(0, expDate.getTime() - now.getTime());
    const remainingDays = Math.ceil(remainingMs / (1000 * 60 * 60 * 24));
    const remYears = Math.floor(remainingDays / 365);
    const remMonths = Math.floor((remainingDays % 365) / 30);

    const accrualFactor = Math.min(0.85, (totalServiceYears / 40) * 0.8);
    const estimatedMonthlyPension = avgSal * accrualFactor;
    const estimatedAnnualPension = estimatedMonthlyPension * 12;

    const eligibilityStatus =
      totalServiceYears >= 25
        ? "مؤهل مبدئيًا للمراجعة حسب سنوات الخدمة"
        : "تحت المراجعة — يلزم استكمال مدة الخدمة النظامية";

    return {
      currentAge: `${currentAgeYears} سنة`,
      totalService: `${totalServiceYears.toFixed(1)} سنة`,
      ageAtRetirement: `${ageAtRetirement} سنة`,
      earlyRetirementDate: expectedRetirementDate,
      remainingTime: `${remYears} سنة و ${remMonths} شهر`,
      estimatedMonthlyPension,
      estimatedAnnualPension,
      eligibilityStatus,
    };
  }, [
    isComplete,
    birthDate,
    serviceYears,
    extraMonths,
    pensionableAvgSalary,
    expectedRetirementDate,
  ]);

  const formatSAR = (val: number) =>
    `${val.toLocaleString("ar-SA", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })} ر.س`;

  return (
    <section
      className="early-retirement-calculator-1"
      aria-label="حاسبة التقاعد المبكر"
    >
      <h1 className="early-retirement-calculator-2">
        حاسبة التقاعد المبكر — تقدير العمر والخدمة والمعاش التقاعدي تلقائيًا
      </h1>

      <div className="early-retirement-calculator-3">
        <div className="early-retirement-calculator-4">
          <div className="early-retirement-calculator-5">
            <label htmlFor="er-dob" className="early-retirement-calculator-6">
              تاريخ الميلاد *
            </label>
            <input
              id="er-dob"
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="early-retirement-calculator-7"
            />
            {!isDobValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى إدخال تاريخ الميلاد
              </p>
            )}
          </div>

          <div className="early-retirement-calculator-5">
            <label htmlFor="er-gender" className="early-retirement-calculator-6">
              الجنس *
            </label>
            <select
              id="er-gender"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="early-retirement-calculator-7"
            >
              <option value="">اختر الجنس</option>
              <option value="male">ذكر</option>
              <option value="female">أنثى</option>
            </select>
            {!isGenderValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى اختيار الجنس
              </p>
            )}
          </div>

          <div className="early-retirement-calculator-5">
            <label htmlFor="er-start" className="early-retirement-calculator-6">
              تاريخ بدء العمل *
            </label>
            <input
              id="er-start"
              type="date"
              value={startWorkDate}
              onChange={(e) => setStartWorkDate(e.target.value)}
              className="early-retirement-calculator-7"
            />
            {!isStartValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى إدخال تاريخ بدء العمل
              </p>
            )}
          </div>

          <div className="early-retirement-calculator-5">
            <label htmlFor="er-years" className="early-retirement-calculator-6">
              سنوات الخدمة *
            </label>
            <input
              id="er-years"
              type="number"
              min="0"
              step="1"
              placeholder="أدخل سنوات الخدمة"
              value={serviceYears}
              onChange={(e) => setServiceYears(e.target.value)}
              className="early-retirement-calculator-7"
            />
            {!isYearsValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى إدخال سنوات الخدمة بشكل صحيح
              </p>
            )}
          </div>

          <div className="early-retirement-calculator-5">
            <label htmlFor="er-months" className="early-retirement-calculator-6">
              أشهر الخدمة الإضافية
            </label>
            <input
              id="er-months"
              type="number"
              min="0"
              max="11"
              step="1"
              placeholder="أدخل أشهر الخدمة الإضافية"
              value={extraMonths}
              onChange={(e) => setExtraMonths(e.target.value)}
              className="early-retirement-calculator-7"
            />
          </div>

          <div className="early-retirement-calculator-5">
            <label htmlFor="er-basic" className="early-retirement-calculator-6">
              الراتب الأساسي *
            </label>
            <input
              id="er-basic"
              type="number"
              min="0"
              step="any"
              placeholder="أدخل الراتب الأساسي"
              value={basicSalary}
              onChange={(e) => setBasicSalary(e.target.value)}
              className="early-retirement-calculator-7"
            />
            {!isBasicValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى إدخال الراتب الأساسي بشكل صحيح
              </p>
            )}
          </div>

          <div className="early-retirement-calculator-5">
            <label htmlFor="er-avg" className="early-retirement-calculator-6">
              متوسط الراتب المعتمد للتقاعد *
            </label>
            <input
              id="er-avg"
              type="number"
              min="0"
              step="any"
              placeholder="أدخل متوسط الراتب المعتمد للتقاعد"
              value={pensionableAvgSalary}
              onChange={(e) => setPensionableAvgSalary(e.target.value)}
              className="early-retirement-calculator-7"
            />
            {!isAvgValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى إدخال متوسط الراتب المعتمد للتقاعد بشكل صحيح
              </p>
            )}
          </div>

          <div className="early-retirement-calculator-5">
            <label htmlFor="er-scheme" className="early-retirement-calculator-6">
              نظام التقاعد *
            </label>
            <select
              id="er-scheme"
              value={retirementScheme}
              onChange={(e) => setRetirementScheme(e.target.value)}
              className="early-retirement-calculator-7"
            >
              <option value="">اختر نظام التقاعد</option>
              <option value="gosi">التأمينات الاجتماعية (GOSI)</option>
              <option value="civil">النظام التقاعدي المدني</option>
            </select>
            {!isSchemeValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى اختيار نظام التقاعد
              </p>
            )}
          </div>

          <div className="early-retirement-calculator-5">
            <label htmlFor="er-expected" className="early-retirement-calculator-6">
              تاريخ التقاعد المتوقع *
            </label>
            <input
              id="er-expected"
              type="date"
              value={expectedRetirementDate}
              onChange={(e) => setExpectedRetirementDate(e.target.value)}
              className="early-retirement-calculator-7"
            />
            {!isExpectedValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى تحديد تاريخ التقاعد المتوقع
              </p>
            )}
          </div>
        </div>

        {!isComplete ? (
          <div className="early-retirement-calculator-8" role="alert">
            يرجى إكمال إدخال البيانات المطلوبة
          </div>
        ) : (
          result && (
            <div className="early-retirement-calculator-9" aria-live="polite">
              <div className="early-retirement-calculator-10">
                <p className="early-retirement-calculator-11">العمر الحالي</p>
                <p className="early-retirement-calculator-12">{result.currentAge}</p>
              </div>
              <div className="early-retirement-calculator-10">
                <p className="early-retirement-calculator-11">إجمالي سنوات الخدمة</p>
                <p className="early-retirement-calculator-12">{result.totalService}</p>
              </div>
              <div className="early-retirement-calculator-10">
                <p className="early-retirement-calculator-11">العمر عند التقاعد</p>
                <p className="early-retirement-calculator-12">{result.ageAtRetirement}</p>
              </div>
              <div className="early-retirement-calculator-10">
                <p className="early-retirement-calculator-11">تاريخ التقاعد المبكر</p>
                <p className="early-retirement-calculator-12">{result.earlyRetirementDate}</p>
              </div>
              <div className="early-retirement-calculator-10">
                <p className="early-retirement-calculator-11">الوقت المتبقي للتقاعد</p>
                <p className="early-retirement-calculator-12">{result.remainingTime}</p>
              </div>
              <div className="early-retirement-calculator-10">
                <p className="early-retirement-calculator-11">المعاش الشهري التقديري</p>
                <p className="early-retirement-calculator-12">
                  {formatSAR(result.estimatedMonthlyPension)}
                </p>
              </div>
              <div className="early-retirement-calculator-10">
                <p className="early-retirement-calculator-11">المعاش السنوي التقديري</p>
                <p className="early-retirement-calculator-12">
                  {formatSAR(result.estimatedAnnualPension)}
                </p>
              </div>
              <div className="early-retirement-calculator-10">
                <p className="early-retirement-calculator-11">حالة الأهلية</p>
                <p className="early-retirement-calculator-12">{result.eligibilityStatus}</p>
              </div>
            </div>
          )
        )}
      </div>

      <p className="early-retirement-calculator-13">
        تمنحك حاسبة التقاعد المبكر تقديرًا فوريًا ومباشرًا لموعد التقاعد والوقت المتبقي للتقاعد والمعاش الشهري والسنوي التقديري دون الحاجة لأي زر تشغيل. بمجرد إدخال تاريخ الميلاد وتاريخ بدء العمل وسنوات الخدمة وأشهر الخدمة الإضافية يتم احتساب إجمالي سنوات الخدمة والعمر عند التقاعد تلقائيًا.
      </p>
      <p className="early-retirement-calculator-13">
        كما تراعي حاسبة التقاعد المبكر إدخال الراتب الأساسي ومتوسط الراتب المعتمد للتقاعد ونظام التقاعد وتاريخ التقاعد المتوقع، مع عرض حالة الأهلية بشكل واضح يساعدك على تخطيط خطوتك القادمة بثقة.
      </p>
      <p className="early-retirement-calculator-13">
        في حال ترك البيانات ناقصة تظهر رسالة تنبيه حمراء أسفل كل حقل غير مكتمل حتى يكتمل الإدخال فتختفي الرسالة وتظهر النتائج المحدثة داخل المتصفح بسرعة عالية.
      </p>

      <div className="early-retirement-calculator-14" role="img" aria-label="مخطط عناصر التخطيط للتقاعد المبكر">
        مخطط التخطيط للتقاعد المبكر: تاريخ الميلاد + سنوات الخدمة وأشهر الخدمة الإضافية + متوسط الراتب المعتمد للتقاعد ← العمر عند التقاعد والوقت المتبقي والمعاش الشهري والسنوي التقديري.
      </div>

      <h2 className="early-retirement-calculator-15">كيف تستخدم حاسبة التقاعد المبكر بفعالية</h2>
      <p className="early-retirement-calculator-13">
        ابدأ بتحديد تاريخ الميلاد والجنس وتاريخ بدء العمل ثم أدخل سنوات الخدمة وأشهر الخدمة الإضافية بدقة، وبعدها أدخل الراتب الأساسي ومتوسط الراتب المعتمد للتقاعد.
      </p>
      <p className="early-retirement-calculator-13">
        اختر نظام التقاعد وحدد تاريخ التقاعد المتوقع لتظهر فورًا بطاقات العمر الحالي وإجمالي سنوات الخدمة والعمر عند التقاعد والوقت المتبقي للتقاعد والمعاش التقديري.
      </p>

      <h2 className="early-retirement-calculator-15">عوامل تحديد المعاش وحالة الأهلية للتقاعد المبكر</h2>
      <p className="early-retirement-calculator-13">
        يعتمد التقدير المالي في حاسبة التقاعد المبكر على إجمالي سنوات الخدمة ومتوسط الراتب المعتمد للتقاعد ونظام التقاعد، مع إبراز حالة الأهلية كمرجع استرشادي أولي.
      </p>
      <p className="early-retirement-calculator-13">
        تساعدك مقارنة المعاش الشهري التقديري والمعاش السنوي التقديري مع التزاماتك المعيشية على معرفة ما إذا كنت بحاجة إلى زيادة سنوات الخدمة أو تعزيز مدخراتك الخاصة.
      </p>

      <h2 className="early-retirement-calculator-15">سيناريوهات عملية لمحاكاة قرار التقاعد المبكر</h2>
      <p className="early-retirement-calculator-13">
        يمكنك تجربة تواريخ تقاعد متوقعة مختلفة داخل حاسبة التقاعد المبكر لملاحظة كيف يؤثر التبكير أو التأجيل على الوقت المتبقي للتقاعد والمعاش الشهري التقديري.
      </p>
      <p className="early-retirement-calculator-13">
        كما تفيد هذه المحاكاة الموظفين الذين يدرسون الانتقال إلى عمل حر أو مشروع خاص بعد التقاعد المبكر ويرغبون في تقدير دخلهم الأساسي مسبقًا.
      </p>

      <h2 className="early-retirement-calculator-15">ضوابط الأنظمة في السعودية وتنبيهات الدقة</h2>
      <p className="early-retirement-calculator-13">
        تخضع حسابات التقاعد في المملكة العربية السعودية لأطر تنظيمية وقواعد نظامية قد تختلف باختلاف الأنظمة وتواريخ الاشتراك، لذلك لا يُعمم حكم واحد على جميع الحالات دون تحقق.
      </p>
      <p className="early-retirement-calculator-13">
        تُعد حاسبة التقاعد المبكر أداة تقديرية سريعة ومجانية، ويُرجع دائمًا إلى القواعد والجهات الرسمية المعتمدة لتأكيد التفاصيل النظامية النهائية.
      </p>

      <div className="maintenance-1">
        <p>قد تكون هذه الحاسبات والأدوات مفيدة لك أيضًا:</p>
        <p dangerouslySetInnerHTML={{ __html: internalLinksHtml }} />
      </div>

      <div className="early-retirement-calculator-16">
        <h2 className="early-retirement-calculator-15">الأسئلة الشائعة حول حاسبة التقاعد المبكر</h2>
        {earlyRetirementCalculatorFaqs.map((faq, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={idx} className="early-retirement-calculator-17">
              <h3 className="early-retirement-calculator-18">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="early-retirement-calculator-19"
                >
                  <span>{faq.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="early-retirement-calculator-20">{faq.answer}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}