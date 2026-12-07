'use client';

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { arProteinCarbsFatCalculatorFaqs } from "./faq";
import "./style.css";

export default function ToolProteinCToolbsFatCalculator() {
  const [weightKg, setWeightKg] = useState("");
  const [heightCm, setHeightCm] = useState("");
  const [calories, setCalories] = useState("");
  const [proteinRatio, setProteinRatio] = useState("");
  const [fatRatio, setFatRatio] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const w = parseFloat(weightKg); const hCm = parseFloat(heightCm); const cal = parseFloat(calories); const pR = parseFloat(proteinRatio); const fR = parseFloat(fatRatio); const complete = !isNaN(w) && w > 0 && !isNaN(hCm) && hCm >= 50 && !isNaN(cal) && cal >= 800 && !isNaN(pR) && pR > 0 && !isNaN(fR) && fR > 0 && (pR + fR) < 95;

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

  const pGrams = Math.round((cal * (pR / 100)) / 4); const fGrams = Math.round((cal * (fR / 100)) / 9); const cRatio = Math.max(5, 100 - pR - fR); const cGrams = Math.round((cal * (cRatio / 100)) / 4); const extraSummary = `الاحتياج اليومي: بروتين ${pGrams} جم، كارب ${cGrams} جم، دهون ${fGrams} جم.`;

  const healthyRangeText =
    complete && minHealthyW > 0
      ? `${minHealthyW.toFixed(1)} كجم - ${maxHealthyW.toFixed(1)} كجم`
      : "—";

  const handleCopy = async () => {
    if (!complete) return;
    const summary = [
      `أداة: حاسبة احتياج الجسم من البروتين والكارب والدهون`,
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
    setWeightKg(""); setHeightCm(""); setCalories(""); setProteinRatio(""); setFatRatio(""); setCopied(false);
  };

  return (
    <main className="Protein-carbs-fat-wrapper">
      <header className="Protein-carbs-fat-header">
        <h1 className="Protein-carbs-fat-title">حاسبة احتياج الجسم من البروتين والكارب والدهون مجاناً وفورياً أونلاين</h1>
      </header>

      <section className="Protein-carbs-fat-card" aria-label="حاسبة احتياج الجسم من البروتين والكارب والدهون">
        <div className="Protein-carbs-fat-grid">
          
          <div className="Protein-carbs-fat-field">
            <label htmlFor="Protein-carbs-fat-1" className="Protein-carbs-fat-label">الوزن (كجم)</label>
            <input id="Protein-carbs-fat-1" type="number" min="1" max="500" step="0.1" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} placeholder="أدخل الوزن بالكيلوجرام" className="Protein-carbs-fat-input" />
            {(!weightKg || parseFloat(weightKg) <= 0) && <p className="Protein-carbs-fat-warning">بليز كومبليت يور إمبورت — يرجى إدخال الوزن</p>}
          </div>
          <div className="Protein-carbs-fat-field">
            <label htmlFor="Protein-carbs-fat-2" className="Protein-carbs-fat-label">الطول (سم)</label>
            <input id="Protein-carbs-fat-2" type="number" min="50" max="260" step="0.1" value={heightCm} onChange={(e) => setHeightCm(e.target.value)} placeholder="أدخل الطول بالسنتيمتر" className="Protein-carbs-fat-input" />
            {(!heightCm || parseFloat(heightCm) < 50) && <p className="Protein-carbs-fat-warning">بليز كومبليت يور إمبورت — يرجى إدخال الطول</p>}
          </div>
          <div className="Protein-carbs-fat-field">
            <label htmlFor="Protein-carbs-fat-3" className="Protein-carbs-fat-label">السعرات اليومية المستهدفة</label>
            <input id="Protein-carbs-fat-3" type="number" min="800" max="8000" step="10" value={calories} onChange={(e) => setCalories(e.target.value)} placeholder="مثال: 2000 سعرة" className="Protein-carbs-fat-input" />
            {(!calories || parseFloat(calories) < 800) && <p className="Protein-carbs-fat-warning">بليز كومبليت يور إمبورت — يرجى إدخال السعرات</p>}
          </div>
          <div className="Protein-carbs-fat-field">
            <label htmlFor="Protein-carbs-fat-4" className="Protein-carbs-fat-label">نسبة البروتين (%)</label>
            <input id="Protein-carbs-fat-4" type="number" min="10" max="60" step="1" value={proteinRatio} onChange={(e) => setProteinRatio(e.target.value)} placeholder="مثال: 30" className="Protein-carbs-fat-input" />
            {(!proteinRatio || parseFloat(proteinRatio) <= 0) && <p className="Protein-carbs-fat-warning">بليز كومبليت يور إمبورت — يرجى إدخال نسبة البروتين</p>}
          </div>
          <div className="Protein-carbs-fat-field">
            <label htmlFor="Protein-carbs-fat-5" className="Protein-carbs-fat-label">نسبة الدهون (%)</label>
            <input id="Protein-carbs-fat-5" type="number" min="10" max="55" step="1" value={fatRatio} onChange={(e) => setFatRatio(e.target.value)} placeholder="مثال: 25" className="Protein-carbs-fat-input" />
            {(!fatRatio || parseFloat(fatRatio) <= 0) && <p className="Protein-carbs-fat-warning">بليز كومبليت يور إمبورت — يرجى إدخال نسبة الدهون</p>}
          </div>
        
        </div>

        {complete && (
          <div className="Protein-carbs-fat-result-box" role="region" aria-live="polite" aria-label="النتائج المحسوبة">
            <div className="Protein-carbs-fat-result-grid">
              <div className="Protein-carbs-fat-metric">
                <span className="Protein-carbs-fat-metric-label">BMI Score (مؤشر كتلة الجسم)</span>
                <span className="Protein-carbs-fat-metric-value">{bmi.toFixed(1)}</span>
              </div>
              <div className="Protein-carbs-fat-metric">
                <span className="Protein-carbs-fat-metric-label">Weight Category (فئة الوزن)</span>
                <span className="Protein-carbs-fat-metric-value">{weightCategory}</span>
              </div>
              <div className="Protein-carbs-fat-metric">
                <span className="Protein-carbs-fat-metric-label">Healthy Weight Range (النطاق الصحي)</span>
                <span className="Protein-carbs-fat-metric-value">{healthyRangeText}</span>
              </div>
              <div className="Protein-carbs-fat-metric">
                <span className="Protein-carbs-fat-metric-label">BMI Classification (تصنيف BMI)</span>
                <span className="Protein-carbs-fat-metric-value">{bmiClassification}</span>
              </div>
              <div className="Protein-carbs-fat-metric">
                <span className="Protein-carbs-fat-metric-label">التغيير المطلوب في الوزن</span>
                <span className="Protein-carbs-fat-metric-value">{weightChangeText}</span>
              </div>
            </div>

            <p className="Protein-carbs-fat-extra-note">{extraSummary}</p>

            <div className="Protein-carbs-fat-actions">
              <button type="button" onClick={handleCopy} className="Protein-carbs-fat-btn-copy">
                Copy Result
              </button>
              <button type="button" onClick={handleReset} className="Protein-carbs-fat-btn-reset">
                Reset
              </button>
              {copied && <span className="Protein-carbs-fat-copied-msg">تم نسخ النتيجة بنجاح</span>}
            </div>
          </div>
        )}
      </section>

      <article className="Protein-carbs-fat-article">
        <p className="Protein-carbs-fat-lead">
          تمنحك هذه الأداة المجانية والفورية تجربة واضحة تعتمد على حاسبة احتياج الجسم من البروتين والكارب والدهون دون تعقيد أو انتظار، مع عرض تلقائي للنتائج فور إدخال البيانات المطلوبة بشكل صحيح.
        </p>
        <p className="Protein-carbs-fat-lead">
          تم تصميم الواجهة بأسلوب عربي مباشر ونص واضح لتسهيل متابعة الصحة اليومية، مع التركيز على الكلمات المفتاحية المرتبطة بـ حاسبة احتياج الجسم من البروتين والكارب والدهون.
        </p>

        <h2>كيفية الاستخدام وفهم النتائج في حاسبة احتياج الجسم من البروتين والكارب والدهون</h2>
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
          كما تغطي المحتويات المرتبطة بالأداة الكلمات البحثية مثل حاسبة احتياج الجسم من البروتين والكارب والدهون بأسلوب تعليمي موثوق يدعم فهم المستخدم دون حشو أو ادعاءات مضللة.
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
              <a href="/ar/ideal-weight-calculator">حاسبة الوزن المثالي</a>\n        <a href="/ar/calorie-calculator">حاسبة السعرات الحرارية</a>\n        <a href="/ar/body-fat-calculator">حساب نسبة الدهون في الجسم</a>\n        <a href="/ar/healthy-diet-plan-generator">جدول رجيم صحي لإنقاص الوزن</a>\n        <a href="/ar/calculate-body-mass">حساب كتلة الجسم ومؤشر BMI</a>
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

      <section className="Protein-carbs-fat-faq-section" aria-label="الأسئلة الشائعة">
        <h2>الأسئلة الشائعة (FAQ)</h2>
        {arProteinCarbsFatCalculatorFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={idx} className="Protein-carbs-fat-faq-item">
              <h3 className="Protein-carbs-fat-faq-h3">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="Protein-carbs-fat-faq-btn"
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="Protein-carbs-fat-faq-answer">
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
