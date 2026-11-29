"use client";

import React, { useEffect, useRef, useState } from "react";
import "./style.css";
import { arImageToPdfFaqs } from "./faq";
import DOMPurify from "isomorphic-dompurify";

interface ImageItem {
  id: string;
  name: string;
  size: number;
  src: string;
  rotation: number;
}

type ViewState = "idle" | "ready" | "loading" | "success";

export default function ImageToPdfArTool() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const pdfBlobUrlRef = useRef<string>("");

  const [images, setImages] = useState<ImageItem[]>([]);
  const [viewState, setViewState] = useState<ViewState>("idle");
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [pageCount, setPageCount] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    return () => {
      if (pdfBlobUrlRef.current) {
        URL.revokeObjectURL(pdfBlobUrlRef.current);
      }
    };
  }, []);

  const handleOpenPicker = () => {
    setErrorMsg("");
    fileInputRef.current?.click();
  };

  const processFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;

    const validFiles = Array.from(fileList).filter((file) =>
      file.type.startsWith("image/")
    );

    if (validFiles.length === 0) {
      setErrorMsg("يرجى اختيار ملفات صور صالحة مثل JPG أو PNG أو WebP.");
      return;
    }

    setErrorMsg("");

    Promise.all(
      validFiles.map(
        (file, idx) =>
          new Promise<ImageItem>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (ev) => {
              resolve({
                id: `${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 8)}`,
                name: file.name,
                size: file.size,
                src: String(ev.target?.result || ""),
                rotation: 0,
              });
            };
            reader.onerror = () => reject(new Error("تعذر قراءة الصورة"));
            reader.readAsDataURL(file);
          })
      )
    )
      .then((newItems) => {
        setImages((prev) => [...prev, ...newItems]);
        setViewState("ready");
      })
      .catch(() => {
        setErrorMsg("حدث خطأ أثناء قراءة إحدى الصور، يرجى المحاولة مرة أخرى.");
      });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    processFiles(e.target.files);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    processFiles(e.dataTransfer.files);
  };

  const handleDelete = (index: number) => {
    setImages((prev) => {
      const updated = prev.filter((_, i) => i !== index);
      if (updated.length === 0) {
        setViewState("idle");
      }
      return updated;
    });
  };

  const handleMoveUp = (index: number) => {
    if (index <= 0) return;
    setImages((prev) => {
      const next = [...prev];
      [next[index], next[index - 1]] = [next[index - 1], next[index]];
      return next;
    });
  };

  const handleMoveDown = (index: number) => {
    setImages((prev) => {
      if (index >= prev.length - 1) return prev;
      const next = [...prev];
      [next[index], next[index + 1]] = [next[index + 1], next[index]];
      return next;
    });
  };

  const handleRotate = (index: number, delta: number) => {
    setImages((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, rotation: (item.rotation + delta + 360) % 360 } : item
      )
    );
  };

  const loadHtmlImage = (src: string): Promise<HTMLImageElement> =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("فشل تحميل الصورة"));
      img.src = src;
    });

  const handleConvertToPdf = async () => {
    if (images.length === 0) return;

    setViewState("loading");
    setErrorMsg("");

    try {
      const { jsPDF } = await import("jspdf");
      let pdfDoc: InstanceType<typeof jsPDF> | null = null;

      for (let i = 0; i < images.length; i += 1) {
        const current = images[i];
        const imgEl = await loadHtmlImage(current.src);

        const isRotated90or270 = current.rotation % 180 !== 0;
        const canvas = document.createElement("canvas");
        canvas.width = isRotated90or270 ? imgEl.height : imgEl.width;
        canvas.height = isRotated90or270 ? imgEl.width : imgEl.height;

        const ctx = canvas.getContext("2d");
        if (!ctx) continue;

        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate((current.rotation * Math.PI) / 180);
        ctx.drawImage(imgEl, -imgEl.width / 2, -imgEl.height / 2);
        ctx.restore();

        const jpegDataUrl = canvas.toDataURL("image/jpeg", 0.95);
        const orientation = canvas.width > canvas.height ? "landscape" : "portrait";

        if (i === 0) {
          pdfDoc = new jsPDF({
            orientation,
            unit: "px",
            format: [canvas.width, canvas.height],
          });
        } else if (pdfDoc) {
          pdfDoc.addPage([canvas.width, canvas.height], orientation);
        }

        pdfDoc?.addImage(jpegDataUrl, "JPEG", 0, 0, canvas.width, canvas.height);
      }

      if (!pdfDoc) {
        throw new Error("تعذر إنشاء ملف PDF");
      }

      const blob = pdfDoc.output("blob");
      if (pdfBlobUrlRef.current) {
        URL.revokeObjectURL(pdfBlobUrlRef.current);
      }
      pdfBlobUrlRef.current = URL.createObjectURL(blob);

      setPageCount(images.length);
      setViewState("success");
    } catch {
      setErrorMsg("تعذر إتمام التحويل الآن، يرجى التحقق من الصور والمحاولة مجددًا.");
      setViewState("ready");
    }
  };

  const handleDownloadPdf = () => {
    if (!pdfBlobUrlRef.current) return;
    const link = document.createElement("a");
    link.href = pdfBlobUrlRef.current;
    link.download = "tahwil-al-suwar-pdf.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleResetAfterDownload = () => {
    setViewState(images.length > 0 ? "ready" : "idle");
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="ar-jpg-pdf-1" aria-label="أداة تحويل الصوره الى بي دي اف">
      <div className="ar-jpg-pdf-2">
        <div
          className={`ar-jpg-pdf-3 ${isDragging ? "ar-jpg-pdf-drag" : ""}`}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
        >
          <div className="ar-jpg-pdf-4" aria-hidden="true">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="12" y1="18" x2="12" y2="12" />
              <polyline points="9 15 12 12 15 15" />
            </svg>
          </div>

          <div className="ar-jpg-pdf-5">رفع الصور لإنشاء ملف PDF</div>
          <p className="ar-jpg-pdf-6">
            يدعم صيغ JPG وJPEG وPNG وWebP وGIF مع إمكانية إعادة الترتيب والتدوير
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="ar-jpg-pdf-8"
            aria-label="اختيار الصور للتحويل إلى PDF"
            onChange={handleFileChange}
          />

          <button
            type="button"
            className="ar-jpg-pdf-7"
            onClick={handleOpenPicker}
          >
            اختيار الصور من الجهاز
          </button>

          {errorMsg && (
            <p role="alert" style={{ marginTop: "14px", color: "#991b1b", fontWeight: 600 }}>
              {errorMsg}
            </p>
          )}
        </div>

        {viewState !== "loading" && viewState !== "success" && images.length > 0 && (
          <>
            <div className="ar-jpg-pdf-9" aria-live="polite">
              <span>إجمالي الصور المحددة:</span>
              <strong>{images.length}</strong>
            </div>

            <div className="ar-jpg-pdf-10" aria-label="معاينة الصور المحددة">
              {images.map((img, index) => (
                <article key={img.id} className="ar-jpg-pdf-11">
                  <img
                    src={img.src}
                    alt={`معاينة ${img.name}`}
                    className="ar-jpg-pdf-12"
                    style={{ transform: `rotate(${img.rotation}deg)` }}
                  />

                  <div className="ar-jpg-pdf-13">
                    <div className="ar-jpg-pdf-13-name">{img.name}</div>
                    <div className="ar-jpg-pdf-13-size">
                      {(img.size / 1024).toFixed(1)} كيلوبايت
                    </div>
                  </div>

                  <div className="ar-jpg-pdf-14">
                    <button
                      type="button"
                      className="ar-jpg-pdf-15"
                      aria-label={`حذف ${img.name}`}
                      onClick={() => handleDelete(index)}
                    >
                      حذف
                    </button>

                    <button
                      type="button"
                      className="ar-jpg-pdf-16"
                      aria-label={`نقل ${img.name} للأعلى`}
                      disabled={index === 0}
                      onClick={() => handleMoveUp(index)}
                    >
                      للأعلى
                    </button>

                    <button
                      type="button"
                      className="ar-jpg-pdf-16"
                      aria-label={`نقل ${img.name} للأسفل`}
                      disabled={index === images.length - 1}
                      onClick={() => handleMoveDown(index)}
                    >
                      للأسفل
                    </button>

                    <button
                      type="button"
                      className="ar-jpg-pdf-17"
                      aria-label={`تدوير ${img.name} عكس عقارب الساعة`}
                      onClick={() => handleRotate(index, -90)}
                    >
                      ⟲
                    </button>

                    <button
                      type="button"
                      className="ar-jpg-pdf-17"
                      aria-label={`تدوير ${img.name} مع عقارب الساعة`}
                      onClick={() => handleRotate(index, 90)}
                    >
                      ⟳
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="ar-jpg-pdf-18">
              <button
                type="button"
                className="ar-jpg-pdf-18-sec"
                onClick={handleOpenPicker}
              >
                إضافة صور أخرى
              </button>

              <button
                type="button"
                className="ar-jpg-pdf-7"
                onClick={handleConvertToPdf}
              >
                تحويل إلى PDF الآن
              </button>
            </div>
          </>
        )}

        {viewState === "loading" && (
          <div className="ar-jpg-pdf-19" role="status" aria-live="polite">
            <div className="ar-jpg-pdf-20" aria-hidden="true" />
            <h2>جارٍ إنشاء ملف PDF...</h2>
            <p>يُرجى الانتظار بضع لحظات حتى يتم تجهيز الصفحات.</p>
          </div>
        )}

        {viewState === "success" && (
          <div className="ar-jpg-pdf-21" role="status" aria-live="polite">
            <h2>تم إنشاء ملف PDF بنجاح</h2>
            <p>إجمالي عدد الصفحات في الملف الجاهز: {pageCount}</p>

            <div className="ar-jpg-pdf-18">
              <button
                type="button"
                className="ar-jpg-pdf-7"
                onClick={handleDownloadPdf}
              >
                تحميل ملف PDF
              </button>

              <button
                type="button"
                className="ar-jpg-pdf-18-sec"
                onClick={handleResetAfterDownload}
              >
                العودة إلى الصور
              </button>
            </div>
          </div>
        )}
      </div>

      {/* SEO Content Below Tool */}
      <article className="ar-jpg-pdf-22">
        <h1>تحويل الصوره الى بي دي اف وتحويل الصور الى بي دي اف بسهولة وسرعة</h1>

        <p>
          تُتيح لك هذه الأداة المتكاملة تنفيذ تحويل صورة الى pdf و تحويل الصور الى بي دي اف و تحويل الصورة الى بي دي اف و تحويل الصوره الى بي دي اف و تحويل الصوره الىpdf و تحويل الصورة الى pdf و تحويل صوره الي pdf و تحويل من صوره الى pdf و تحويل الصورة ل pdf و تحويل صورة الى ملف pdf و تحويل من صوره الى بي دي اف و تحويل الصوره ل pdf و تحويل الصورة الى ملف pdf ضمن خطوات واضحة ومباشرة تناسب الاستخدام اليومي على الهواتف الذكية وأجهزة الكمبيوتر دون تعقيد.
        </p>

        <p>
          سواء كنت تجمع صور الفواتير أو أوراق المذاكرة أو المستندات الممسوحة ضوئيًا، فإن دمجها في ملف PDF موحد يحافظ على ترتيب الصفحات ويجعل مشاركتها وطباعتها أكثر سهولة. يمكنك معاينة كل صورة والتحقق من وضوحها قبل بدء عملية الإنشاء النهائية.
        </p>

        <h2>خطوات عملية لترتيب الصفحات قبل تحويل الصوره الى بي دي اف</h2>
        <p>
          يبدأ تنظيم الملف الناجح بتحديد الصور المطلوبة ثم ضبط تسلسلها بالطريقة التي يقرأ بها المستلم المحتوى. من خلال أزرار التحريك للأعلى وللأسفل، يمكنك إعادة ترتيب الصفحات بمرونة تامة دون الحاجة إلى حذف الصور وإعادة رفعها من البداية عند تغيير التسلسل.
        </p>
        <p>
          كما يساعد تدوير الصفحات المائلة أو المقلوبة بزاوية تسعين درجة على جعل النصوص والجداول واضحة ومريحة للقراءة. هذا الضبط المسبق يختصر الكثير من الوقت ويجعل عملية تحويل من صوره الى بي دي اف وتحويل من صوره الى pdf أكثر دقة وموثوقية.
        </p>

        <h2>مزايا تحويل صوره الي pdf وتحويل الصورة ل pdf للمستندات والطلاب</h2>
        <p>
          عند إعداد ملفات دراسية أو تقارير مرئية، يُعد تحويل صوره الي pdf خيارًا عمليًا يجمع الصور المتفرقة في وثيقة واحدة يسهل فتحها على مختلف الأنظمة. كما أن الاعتماد على تحويل الصورة ل pdf وتحويل الصوره ل pdf يقلل من احتمالية ضياع ترتيب الصفحات أثناء الإرسال عبر البريد الإلكتروني أو تطبيقات التواصل.
        </p>
        <p>
          تعمل الواجهة بتصميم متجاوب وألوان متباينة تراعي سهولة القراءة والوصول، مما يجعل إنجاز المهام السريعة مريحًا سواء كنت تعمل من هاتف محمول أثناء التنقل أو من جهاز مكتبي لإعداد ملفات العمل.
        </p>

        <h2>نصائح لضمان جودة عالية عند تحويل صورة الى ملف pdf</h2>
        <p>
          للحصول على أفضل نتيجة عند تحويل صورة الى ملف pdf وتحويل الصورة الى ملف pdf، يُفضل اختيار صور واضحة ذات إضاءة جيدة وخالية من التشويش قدر الإمكان. كما يُنصح بمراجعة اتجاه كل صفحة بعد التدوير والتأكد من عدم وجود صور مكررة أو غير ضرورية قبل الضغط على زر التحويل.
        </p>
        <p>
          تتوافق الأداة مع مختلف الصيغ الشائعة للصور وتراعي أبعاد كل صفحة تلقائيًا، وهو ما يدعم تجربة سلسة عند تحويل الصوره الىpdf وعند تحويل الصورة الى pdf للملفات الشخصية أو المهنية.
        </p>

        {/* Internal and External Links */}
<div className="maintenance-1">
  <p>
    قد تجد أيضًا هذه الأدوات والأدلة المفيدة:
  </p>

  <p
    dangerouslySetInnerHTML={{
      __html: DOMPurify.sanitize(`
        <a href="/word-to-pdf-transfer-from-conversion-word-to-pdf
"> كلمة إلى PDF </a>
        <a href="/pdf-to-image"> تحويل قوات الدفاع الشعبي إلى صورة </a>
      `)
    }}
  />
</div>


        <h2>الأسئلة الشائعة حول تحويل الصور الى بي دي اف</h2>
        <p>
          جمعنا هنا أبرز الاستفسارات التي تتكرر حول تحويل الصور الى بي دي اف وكيفية الاستفادة من أدوات الدمج والتصدير في مختلف الحالات اليومية. اضغط على أي سؤال لعرض الإجابة الكاملة أو إخفائها.
        </p>

        <div className="ar-jpg-pdf-23" aria-label="الأسئلة الشائعة">
          {arImageToPdfFaqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            const panelId = `ar-jpg-pdf-faq-panel-${idx}`;
            const btnId = `ar-jpg-pdf-faq-btn-${idx}`;

            return (
              <div key={faq.question} className="ar-jpg-pdf-24">
                <h3 className="ar-jpg-pdf-25">
                  <button
                    id={btnId}
                    type="button"
                    className="ar-jpg-pdf-26"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleFaq(idx)}
                  >
                    <span>{faq.question}</span>
                    <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className="ar-jpg-pdf-27"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </article>
    </section>
  );
}