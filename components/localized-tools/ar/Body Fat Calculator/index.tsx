'use client';

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { arBodyFatCalculatorFaqs } from "./faq";
import "./style.css";

export default function ToolBodyFatCalculator() {
  const [weightKg, setWeightKg] = useState("");
  const [heightCm, setHeightCm] = useState("");
  const [ageYears, setAgeYears] = useState("");
  const [gender, setGender] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const w = parseFloat(weightKg); const hCm = parseFloat(heightCm); const a = parseFloat(ageYears); const complete = !isNaN(w) && w > 0 && !isNaN(hCm) && hCm >= 50 && !isNaN(a) && a > 0 && gender !== "";

  const hMeters = !isNaN(hCm) && hCm > 0 ? hCm / 100 : 0;
  const bmi = complete && hMeters > 0 ? w / (hMeters * hMeters) : 0;
  const minHealthyW = hMeters > 0 ? 18.5 * hMeters * hMeters : 0;
  const maxHealthyW = hMeters > 0 ? 24.9 * hMeters * hMeters : 0;
  const targetMidW = (minHealthyW + maxHealthyW) / 2;

  let weightCategory = "نطاق طبيعي";
  let bmiClassification = "صحي (18.5 - 24.9)";
  let weightChangeText = "الوزن ضمن النطاق الصحي (0.0 كجم تغيير مطلوب)";

  if (complete) {
    if (bmi < 18.5) {
      weightCategory = "نقص في الوزن";
      bmiClassification = "أقل من الطبيعي (< 18.5)";
      const diff = Math.max(0.1, minHealthyW - w);
      weightChangeText = `زيادة مقترحة بنحو ${diff.toFixed(1)} كجم للوصول إلى الحد الصحي`;
    } else if (bmi < 25) {
      weightCategory = "وزن طبيعي وصحي";
      bmiClassification = "طبيعي (18.5 - 24.9)";
      weightChangeText = `الوزن مثالي حالياً (الفرق عن المتوسط الصحي: ${(w - targetMidW).toFixed(1)} كجم)`;
    } else if (bmi < 30) {
      weightCategory = "زيادة في الوزن";
      bmiClassification = "زيادة وزن (25.0 - 29.9)";
      const diff = Math.max(0.1, w - maxHealthyW);
      weightChangeText = `إنقاص مقترح بنحو ${diff.toFixed(1)} كجم للوصول إلى النطاق الصحي`;
    } else {
      weightCategory = "سمنة";
      bmiClassification = "سمنة (>= 30.0)";
      const diff = Math.max(0.1, w - maxHealthyW);
      weightChangeText = `إنقاص مقترح بنحو ${diff.toFixed(1)} كجم كهدف مبدئي نحو النطاق الصحي`;
    }
  }

  const sexFactor = gender === "male" ? 1 : 0; const bodyFatPct = Math.max(3, Math.min(65, 1.2 * bmi + 0.23 * a - 10.8 * sexFactor - 5.4)); const extraSummary = `نسبة الدهون التقديرية في الجسم: ${bodyFatPct.toFixed(1)}%.`;

  const healthyRangeText =
    complete && minHealthyW > 0
      ? `${minHealthyW.toFixed(1)} كجم - ${maxHealthyW.toFixed(1)} كجم`
      : "—";

  const handleCopy = async () => {
    if (!complete) return;
    const summary = [
      `أداة: حساب نسبة الدهون في الجسم`,
      `مؤشر كتلة الجسم (BMI Score): ${bmi.toFixed(1)}`,
      `فئة الوزن (Weight Category): ${weightCategory}`,
      `النطاق الصحي للوزن (Healthy Weight Range): ${healthyRangeText}`,
      `تصنيف مؤشر الكتلة (BMI Classification): ${bmiClassification}`,
      `التغيير المطلوب في الوزن: ${weightChangeText}`,
      extraSummary,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setWeightKg(""); setHeightCm(""); setAgeYears(""); setGender(""); setCopied(false);
  };

  return (
    <main className="Body-fat-calculator-wrapper">
      <header className="Body-fat-calculator-header">
        <h1 className="Body-fat-calculator-title">حساب نسبة الدهون في الجسم مجاناً وفورياً أونلاين</h1>
      </header>

      <section className="Body-fat-calculator-card" aria-label="حساب نسبة الدهون في الجسم">
        <div className="Body-fat-calculator-grid">
          
          <div className="Body-fat-calculator-field">
            <label htmlFor="Body-fat-calculator-1" className="Body-fat-calculator-label">الوزن (كجم)</label>
            <input id="Body-fat-calculator-1" type="number" min="1" max="500" step="0.1" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} placeholder="أدخل الوزن بالكيلوجرام" className="Body-fat-calculator-input" />
            {(!weightKg || parseFloat(weightKg) <= 0) && <p className="Body-fat-calculator-warning">بليز كومبليت يور إمبورت — يرجى إدخال الوزن</p>}
          </div>
          <div className="Body-fat-calculator-field">
            <label htmlFor="Body-fat-calculator-2" className="Body-fat-calculator-label">الطول (سم)</label>
            <input id="Body-fat-calculator-2" type="number" min="50" max="260" step="0.1" value={heightCm} onChange={(e) => setHeightCm(e.target.value)} placeholder="أدخل الطول بالسنتيمتر" className="Body-fat-calculator-input" />
            {(!heightCm || parseFloat(heightCm) < 50) && <p className="Body-fat-calculator-warning">بليز كومبليت يور إمبورت — يرجى إدخال الطول</p>}
          </div>
          <div className="Body-fat-calculator-field">
            <label htmlFor="Body-fat-calculator-3" className="Body-fat-calculator-label">العمر (سنوات)</label>
            <input id="Body-fat-calculator-3" type="number" min="1" max="120" step="1" value={ageYears} onChange={(e) => setAgeYears(e.target.value)} placeholder="أدخل العمر بالسنوات" className="Body-fat-calculator-input" />
            {(!ageYears || parseFloat(ageYears) <= 0) && <p className="Body-fat-calculator-warning">بليز كومبليت يور إمبورت — يرجى إدخال العمر</p>}
          </div>
          <div className="Body-fat-calculator-field">
            <label htmlFor="Body-fat-calculator-4" className="Body-fat-calculator-label">الجنس</label>
            <select id="Body-fat-calculator-4" value={gender} onChange={(e) => setGender(e.target.value)} className="Body-fat-calculator-select">
              <option value="">اختر الجنس</option>
              <option value="male">ذكر</option>
              <option value="female">أنثى</option>
            </select>
            {!gender && <p className="Body-fat-calculator-warning">بليز كومبليت يور إمبورت — يرجى اختيار الجنس</p>}
          </div>
        
        </div>

        {complete && (
          <div className="Body-fat-calculator-result-box" role="region" aria-live="polite" aria-label="النتائج المحسوبة">
            <div className="Body-fat-calculator-result-grid">
              <div className="Body-fat-calculator-metric">
                <span className="Body-fat-calculator-metric-label">BMI Score (مؤشر كتلة الجسم)</span>
                <span className="Body-fat-calculator-metric-value">{bmi.toFixed(1)}</span>
              </div>
              <div className="Body-fat-calculator-metric">
                <span className="Body-fat-calculator-metric-label">Weight Category (فئة الوزن)</span>
                <span className="Body-fat-calculator-metric-value">{weightCategory}</span>
              </div>
              <div className="Body-fat-calculator-metric">
                <span className="Body-fat-calculator-metric-label">Healthy Weight Range (النطاق الصحي)</span>
                <span className="Body-fat-calculator-metric-value">{healthyRangeText}</span>
              </div>
              <div className="Body-fat-calculator-metric">
                <span className="Body-fat-calculator-metric-label">BMI Classification (تصنيف BMI)</span>
                <span className="Body-fat-calculator-metric-value">{bmiClassification}</span>
              </div>
              <div className="Body-fat-calculator-metric">
                <span className="Body-fat-calculator-metric-label">التغيير المطلوب في الوزن</span>
                <span className="Body-fat-calculator-metric-value">{weightChangeText}</span>
              </div>
            </div>

            <p className="Body-fat-calculator-extra-note">{extraSummary}</p>

            <div className="Body-fat-calculator-actions">
              <button type="button" onClick={handleCopy} className="Body-fat-calculator-btn-copy">
                Copy Result
              </button>
              <button type="button" onClick={handleReset} className="Body-fat-calculator-btn-reset">
                Reset
              </button>
              {copied && <span className="Body-fat-calculator-copied-msg">تم نسخ النتيجة بنجاح</span>}
            </div>
          </div>
        )}
      </section>

      <article className="Body-fat-calculator-article">
        <p className="Body-fat-calculator-lead">
          تمنحك هذه الأداة المجانية والفورية تجربة واضحة تعتمد على حساب نسبة الدهون في الجسم دون تعقيد أو انتظار، مع عرض تلقائي للنتائج فور إدخال البيانات المطلوبة بشكل صحيح.
        </p>
        <p className="Body-fat-calculator-lead">
          تم تصميم الواجهة بأسلوب عربي مباشر ونص واضح لتسهيل متابعة الصحة اليومية، مع التركيز على الكلمات المفتاحية المرتبطة بـ حساب نسبة الدهون في الجسم.
        </p>

        <h2>كيفية الاستخدام وفهم النتائج في حساب نسبة الدهون في الجسم</h2>
        <p>
          يبدأ استخدام الأداة عبر إدخال القيم المطلوبة في الحقول الظاهرة أعلاه دون أي قيم افتراضية مسبقة، مما يضمن أن يعبر الناتج عن بياناتك الفعلية فقط. فور اكتمال الإدخال تظهر النتائج تلقائياً شاملة مؤشر كتلة الجسم وتصنيفه والنطاق الصحي المناسب.
        </p>
        <p>
          يساعدك هذا العرض الفوري على مقارنة وضعك الحالي بالنطاق الصحي للوزن ومعرفة اتجاه التغيير المطلوب سواء كان خفضاً تدريجياً أو زيادة مدروسة أو تثبيتاً للمستوى الحالي.
        </p>

        <h2>المزايا الرئيسية وتجربة الاستخدام السريعة</h2>
        <p>
          تعمل الأداة مباشرة في المتصفح بسرعة عالية ووضوح بصري عالٍ مع تباين واضح بين النصوص والخلفية البيضاء، لتكون مريحة على مختلف الشاشات ومتوافقة مع معايير إمكانية الوصول ونتائج البحث.
        </p>
        <p>
          كما تغطي المحتويات المرتبطة بالأداة الكلمات البحثية مثل حساب نسبة الدهون في الجسم بأسلوب تعليمي موثوق يدعم فهم المستخدم دون حشو أو ادعاءات مضللة.
        </p>

        <h2>أمثلة عملية وحالات استخدام يومية</h2>
        <p>
          يمكن للشخص الذي يبدأ برنامجاً غذائياً أو رياضياً استخدام هذه الحاسبة أسبوعياً لملاحظة التغير في مؤشر كتلة الجسم ومقدار التقدم نحو النطاق الصحي للوزن بواقعية وهدوء.
        </p>
        <p>
          كذلك يستفيد المهتمون بتنظيم الوجبات أو متابعة اللياقة من ربط هذه المؤشرات بخطوات عملية منتظمة مثل شرب الماء الكافي، وتحسين جودة النوم، وممارسة الحركة اليومية.
        </p>

        <h2>إرشادات صحية وملاحظات مهمة</h2>
        <p>
          رغم أن مؤشر كتلة الجسم والنطاقات الحسابية أدوات مفيدة للفحص الأولي، فإنها لا تفرق مباشرة بين الكتلة العضلية والدهنية لدى الرياضيين أو كبار السن أو الحوامل.
        </p>
        <p>
          لذلك يُنصح باعتماد هذه النتائج كنقطة انطلاق تعليمية ومراجعة الطبيب أو أخصائي التغذية عند الرغبة في وضع خطة علاجية أو غذائية مخصصة.
        </p>
      </article>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>
          قد تجد هذه الأدوات والأدلة المفيدة أيضاً:
        </p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
              <a href="/ar/ideal-weight-calculator">حاسبة الوزن المثالي</a>\n        <a href="/ar/calorie-calculator">حاسبة السعرات الحرارية</a>\n        <a href="/ar/protein-carbs-fat-calculator">حاسبة البروتين والكارب والدهون</a>\n        <a href="/ar/healthy-diet-plan-generator">جدول رجيم صحي لإنقاص الوزن</a>\n        <a href="/ar/calculate-body-mass">حساب كتلة الجسم ومؤشر BMI</a>
            `)
          }}
        />
      </div>

      <p className="maintenance-1">
        يمكنك تجربة أدوات خارجية إضافية عبر{" "}
        <a
          href="https://www.niddk.nih.gov/bwp"
          target="_blank"
          rel="noopener noreferrer"
        >
          المعهد الوطني للسكري وأمراض الجهاز الهضمي والكلى (NIDDK)
        </a>
        .
      </p>

      <section className="Body-fat-calculator-faq-section" aria-label="الأسئلة الشائعة">
        <h2>الأسئلة الشائعة (FAQ)</h2>
        {arBodyFatCalculatorFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={idx} className="Body-fat-calculator-faq-item">
              <h3 className="Body-fat-calculator-faq-h3">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="Body-fat-calculator-faq-btn"
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="Body-fat-calculator-faq-answer">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </section>
    </main>
  );
}
