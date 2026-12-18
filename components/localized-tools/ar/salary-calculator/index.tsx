"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { salaryCalculatorFaqs } from "./faq";
import "./style.css";

const inlineErrorStyle: React.CSSProperties = {
  color: "#dc2626",
  fontSize: "0.86rem",
  fontWeight: 700,
  marginTop: "4px",
  lineHeight: 1.5,
};

const internalLinksHtml = DOMPurify.sanitize(`
  <a href="/ar/early-retirement-calculator">حاسبة التقاعد المبكر</a>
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

export default function SalaryCalculatorTool() {
  const [basicSalary, setBasicSalary] = useState<string>("");
  const [housingAllowance, setHousingAllowance] = useState<string>("");
  const [transportAllowance, setTransportAllowance] = useState<string>("");
  const [additionalAllowances, setAdditionalAllowances] = useState<string>("");
  const [otherDeductions, setOtherDeductions] = useState<string>("");
  const [nationality, setNationality] = useState<string>("");
  const [gosiCategory, setGosiCategory] = useState<string>("");
  const [startDate, setStartDate] = useState<string>("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const basicNum = parseFloat(basicSalary);
  const isBasicValid = basicSalary.trim() !== "" && !Number.isNaN(basicNum) && basicNum > 0;
  const isNationalityValid = nationality.trim() !== "";
  const isGosiValid = gosiCategory.trim() !== "";
  const isStartDateValid = startDate.trim() !== "";

  const isComplete =
    isBasicValid && isNationalityValid && isGosiValid && isStartDateValid;

  const calculation = useMemo(() => {
    if (!isComplete) return null;

    const basic = parseFloat(basicSalary) || 0;
    const housing = parseFloat(housingAllowance) || 0;
    const transport = parseFloat(transportAllowance) || 0;
    const extra = parseFloat(additionalAllowances) || 0;
    const otherDed = parseFloat(otherDeductions) || 0;

    const grossSalary = basic + housing + transport + extra;

    let gosiRate = 0.0975;
    if (nationality === "non-saudi") {
      gosiRate = 0.0;
    } else if (gosiCategory === "basic-only") {
      gosiRate = 0.09;
    }

    const gosiBase = gosiCategory === "basic-only" ? basic : basic + housing;
    const gosiDeduction = gosiBase * gosiRate;
    const totalDeductions = gosiDeduction + otherDed;
    const netSalary = Math.max(0, grossSalary - totalDeductions);
    const dailySalary = netSalary / 30;
    const hourlySalary = dailySalary / 8;
    const annualSalary = netSalary * 12;

    return {
      basic,
      housing,
      transport,
      extra,
      otherDed,
      grossSalary,
      gosiDeduction,
      totalDeductions,
      netSalary,
      dailySalary,
      hourlySalary,
      annualSalary,
    };
  }, [
    isComplete,
    basicSalary,
    housingAllowance,
    transportAllowance,
    additionalAllowances,
    otherDeductions,
    nationality,
    gosiCategory,
  ]);

  const formatSAR = (val: number) =>
    `${val.toLocaleString("ar-SA", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })} ر.س`;

  return (
    <section className="salary-calculator-1" aria-label="حاسبة الراتب">
      <h1 className="salary-calculator-2">
        حاسبة الراتب الفورية — حساب الراتب الإجمالي والصافي والتأمينات بدقة
      </h1>

      <div className="salary-calculator-3">
        <div className="salary-calculator-4">
          <div className="salary-calculator-5">
            <label htmlFor="sal-basic" className="salary-calculator-6">
              الراتب الأساسي *
            </label>
            <input
              id="sal-basic"
              type="number"
              min="0"
              step="any"
              placeholder="أدخل الراتب الأساسي"
              value={basicSalary}
              onChange={(e) => setBasicSalary(e.target.value)}
              className="salary-calculator-7"
            />
            {!isBasicValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى إدخال الراتب الأساسي بشكل صحيح
              </p>
            )}
          </div>

          <div className="salary-calculator-5">
            <label htmlFor="sal-housing" className="salary-calculator-6">
              بدل السكن
            </label>
            <input
              id="sal-housing"
              type="number"
              min="0"
              step="any"
              placeholder="أدخل بدل السكن"
              value={housingAllowance}
              onChange={(e) => setHousingAllowance(e.target.value)}
              className="salary-calculator-7"
            />
          </div>

          <div className="salary-calculator-5">
            <label htmlFor="sal-transport" className="salary-calculator-6">
              بدل النقل
            </label>
            <input
              id="sal-transport"
              type="number"
              min="0"
              step="any"
              placeholder="أدخل بدل النقل"
              value={transportAllowance}
              onChange={(e) => setTransportAllowance(e.target.value)}
              className="salary-calculator-7"
            />
          </div>

          <div className="salary-calculator-5">
            <label htmlFor="sal-extra" className="salary-calculator-6">
              بدلات إضافية
            </label>
            <input
              id="sal-extra"
              type="number"
              min="0"
              step="any"
              placeholder="أدخل البدلات الإضافية"
              value={additionalAllowances}
              onChange={(e) => setAdditionalAllowances(e.target.value)}
              className="salary-calculator-7"
            />
          </div>

          <div className="salary-calculator-5">
            <label htmlFor="sal-deductions" className="salary-calculator-6">
              خصومات أخرى
            </label>
            <input
              id="sal-deductions"
              type="number"
              min="0"
              step="any"
              placeholder="أدخل الخصومات الأخرى"
              value={otherDeductions}
              onChange={(e) => setOtherDeductions(e.target.value)}
              className="salary-calculator-7"
            />
          </div>

          <div className="salary-calculator-5">
            <label htmlFor="sal-nationality" className="salary-calculator-6">
              الجنسية *
            </label>
            <select
              id="sal-nationality"
              value={nationality}
              onChange={(e) => setNationality(e.target.value)}
              className="salary-calculator-7"
            >
              <option value="">اختر الجنسية</option>
              <option value="saudi">سعودي</option>
              <option value="non-saudi">غير سعودي</option>
            </select>
            {!isNationalityValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى اختيار الجنسية
              </p>
            )}
          </div>

          <div className="salary-calculator-5">
            <label htmlFor="sal-gosi" className="salary-calculator-6">
              نوع الاشتراك في التأمينات *
            </label>
            <select
              id="sal-gosi"
              value={gosiCategory}
              onChange={(e) => setGosiCategory(e.target.value)}
              className="salary-calculator-7"
            >
              <option value="">اختر نوع الاشتراك</option>
              <option value="saned-included">اشتراك نظامي شامل (أساسي + سكن)</option>
              <option value="basic-only">اشتراك على الراتب الأساسي</option>
              <option value="standard">اشتراك قياسي</option>
            </select>
            {!isGosiValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى اختيار نوع الاشتراك في التأمينات
              </p>
            )}
          </div>

          <div className="salary-calculator-5">
            <label htmlFor="sal-startdate" className="salary-calculator-6">
              تاريخ الالتحاق بالعمل *
            </label>
            <input
              id="sal-startdate"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="salary-calculator-7"
            />
            {!isStartDateValid && (
              <p style={inlineErrorStyle} role="alert">
                يرجى تحديد تاريخ الالتحاق بالعمل
              </p>
            )}
          </div>
        </div>

        {!isComplete ? (
          <div className="salary-calculator-8" role="alert">
            يرجى إكمال إدخال البيانات المطلوبة
          </div>
        ) : (
          calculation && (
            <>
              <div className="salary-calculator-9" aria-live="polite">
                <div className="salary-calculator-10">
                  <p className="salary-calculator-11">إجمالي الراتب</p>
                  <p className="salary-calculator-12">{formatSAR(calculation.grossSalary)}</p>
                </div>
                <div className="salary-calculator-10">
                  <p className="salary-calculator-11">خصم التأمينات الاجتماعية</p>
                  <p className="salary-calculator-12">{formatSAR(calculation.gosiDeduction)}</p>
                </div>
                <div className="salary-calculator-10">
                  <p className="salary-calculator-11">إجمالي الخصومات</p>
                  <p className="salary-calculator-12">{formatSAR(calculation.totalDeductions)}</p>
                </div>
                <div className="salary-calculator-10">
                  <p className="salary-calculator-11">صافي الراتب</p>
                  <p className="salary-calculator-12">{formatSAR(calculation.netSalary)}</p>
                </div>
                <div className="salary-calculator-10">
                  <p className="salary-calculator-11">الراتب اليومي</p>
                  <p className="salary-calculator-12">{formatSAR(calculation.dailySalary)}</p>
                </div>
                <div className="salary-calculator-10">
                  <p className="salary-calculator-11">الراتب بالساعة</p>
                  <p className="salary-calculator-12">{formatSAR(calculation.hourlySalary)}</p>
                </div>
                <div className="salary-calculator-10">
                  <p className="salary-calculator-11">الراتب السنوي</p>
                  <p className="salary-calculator-12">{formatSAR(calculation.annualSalary)}</p>
                </div>
              </div>

              <div className="salary-calculator-13">
                <h2 className="salary-calculator-17">تفاصيل جميع البدلات والخصومات</h2>
                <table className="salary-calculator-14">
                  <thead>
                    <tr>
                      <th>البند</th>
                      <th>القيمة التقديرية</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>الراتب الأساسي</td>
                      <td>{formatSAR(calculation.basic)}</td>
                    </tr>
                    <tr>
                      <td>بدل السكن</td>
                      <td>{formatSAR(calculation.housing)}</td>
                    </tr>
                    <tr>
                      <td>بدل النقل</td>
                      <td>{formatSAR(calculation.transport)}</td>
                    </tr>
                    <tr>
                      <td>بدلات إضافية</td>
                      <td>{formatSAR(calculation.extra)}</td>
                    </tr>
                    <tr>
                      <td>خصم التأمينات الاجتماعية</td>
                      <td>{formatSAR(calculation.gosiDeduction)}</td>
                    </tr>
                    <tr>
                      <td>خصومات أخرى</td>
                      <td>{formatSAR(calculation.otherDed)}</td>
                    </tr>
                    <tr>
                      <td>تاريخ الالتحاق بالعمل</td>
                      <td>{startDate}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )
        )}
      </div>

      <p className="salary-calculator-15">
        تُعد حاسبة الراتب أداة عملية وسريعة تساعدك على حساب الراتب الإجمالي وصافي الراتب تلقائيًا دون الحاجة لأي زر حساب، بمجرد إدخال بياناتك الوظيفية والمالية الأساسية. تدعم الأداة احتساب بدل السكن وبدل النقل والبدلات الإضافية والخصومات الأخرى مع مراعاة الجنسية ونوع الاشتراك في التأمينات وتاريخ الالتحاق بالعمل.
      </p>
      <p className="salary-calculator-15">
        كما تمنحك حاسبة الراتب رؤية واضحة حول الراتب اليومي والراتب بالساعة والراتب السنوي إلى جانب إجمالي الخصومات وخصم التأمينات الاجتماعية، مما يجعل عملية حساب الراتب أكثر شفافية وسهولة للموظفين والمقيمين في المملكة العربية السعودية.
      </p>
      <p className="salary-calculator-15">
        تعمل الأداة بالكامل داخل متصفحك بسرعة عالية وبدون أي قيم افتراضية مسبقة، وعند نقص البيانات تظهر رسالة تنبيه حمراء أسفل كل حقل غير مكتمل حتى يكتمل الإدخال فتختفي الرسالة وتظهر النتائج فورًا.
      </p>

      <div className="salary-calculator-16" role="img" aria-label="مخطط توضيحي لمسار حساب الراتب من الإجمالي إلى الصافي">
        مخطط مسار احتساب الراتب: الراتب الأساسي + بدل السكن + بدل النقل + البدلات الإضافية = إجمالي الراتب ← خصم التأمينات الاجتماعية والخصومات الأخرى = صافي الراتب والراتب السنوي واليومي والساعي.
      </div>

      <h2 className="salary-calculator-17">كيفية استخدام حاسبة الراتب وحساب الراتب خطوة بخطوة</h2>
      <p className="salary-calculator-15">
        لبدء حساب الراتب بدقة عبر حاسبة الراتب، أدخل أولًا الراتب الأساسي ثم أضف قيمة بدل السكن وبدل النقل والبدلات الإضافية إن وجدت، وبعدها أدخل أي خصومات أخرى تؤثر على دخلك الشهري.
      </p>
      <p className="salary-calculator-15">
        اختر بعد ذلك الجنسية ونوع الاشتراك في التأمينات وحدد تاريخ الالتحاق بالعمل؛ وستلاحظ أن الأداة تعرض إجمالي الراتب وخصم التأمينات الاجتماعية وصافي الراتب بشكل فوري وتلقائي دون أي خطوات إضافية.
      </p>

      <h2 className="salary-calculator-17">أهم مميزات حاسبة الراتب في تحليل الدخل والبدلات</h2>
      <p className="salary-calculator-15">
        تتميز حاسبة الراتب بعرض تفاصيل جميع البدلات والخصومات بوضوح يساعد الموظف على فهم تركيب راتبه الشهري ومعرفة الفارق بين الراتب الأساسي وإجمالي الراتب وصافي الراتب.
      </p>
      <p className="salary-calculator-15">
        كما توفر حاسبة الراتب احتسابًا فوريًا للراتب اليومي والراتب بالساعة والراتب السنوي، وهو ما يسهل مقارنة العروض الوظيفية وحساب قيمة ساعات العمل أو خطط الادخار السنوية.
      </p>

      <h2 className="salary-calculator-17">أمثلة عملية وحالات استخدام لحساب الراتب في السعودية</h2>
      <p className="salary-calculator-15">
        يمكن استخدام حاسبة الراتب عند استلام عرض وظيفي جديد لمقارنة أثر بدل السكن وبدل النقل والبدلات الإضافية على صافي الراتب الشهري والراتب السنوي قبل توقيع العقد.
      </p>
      <p className="salary-calculator-15">
        كذلك تفيد الأداة في مراجعة الميزانية الشهرية عند إضافة خصومات أخرى أو متابعة خصم التأمينات الاجتماعية وفق تاريخ الالتحاق بالعمل ونوع الاشتراك المعتمد.
      </p>

      <h2 className="salary-calculator-17">إرشادات التنظيم والتنبيهات النظامية عند حساب الراتب</h2>
      <p className="salary-calculator-15">
        تعتمد الحسابات التقديرية للتأمينات الاجتماعية على معايير مرجعية عامة مرتبطة بالجنسية ونوع الاشتراك وتاريخ الالتحاق بالعمل، وتُعد أداة مساعدة سريعة وليست بديلًا عن البيانات الرسمية المعتمدة.
      </p>
      <p className="salary-calculator-15">
        يُنصح دائمًا بمراجعة كشف الراتب المعتمد أو الأنظمة الصادرة عن الجهات المختصة في المملكة العربية السعودية للتأكد من التفاصيل النظامية الدقيقة لحالتك الوظيفية.
      </p>

      <div className="maintenance-1">
        <p>قد تكون هذه الحاسبات والأدوات مفيدة لك أيضًا:</p>
        <p dangerouslySetInnerHTML={{ __html: internalLinksHtml }} />
      </div>

      <div className="salary-calculator-18">
        <h2 className="salary-calculator-17">الأسئلة الشائعة حول حاسبة الراتب</h2>
        {salaryCalculatorFaqs.map((faq, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={idx} className="salary-calculator-19">
              <h3 className="salary-calculator-20">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="salary-calculator-21"
                >
                  <span>{faq.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="salary-calculator-22">{faq.answer}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}