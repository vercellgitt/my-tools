"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { esBmiMenFaqs } from "./faq";
import "./style.css";

export default function esBmiMenTool() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [toast, setToast] = useState<string>("");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  const copySummary = (text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      showToast("Resultado copiado al portapapeles");
    }
  };
  const [peso, setPeso] = useState<string>("");
  const [altura, setAltura] = useState<string>("");
  const [edad, setEdad] = useState<string>("");

  const w = parseFloat(peso);
  const h = parseFloat(altura);
  const a = parseFloat(edad);

  const pesoError = !peso ? "Por favor, completa tu peso en kg" : (w <= 10 || w > 400 ? "Introduce un peso válido (10–400 kg)" : "");
  const alturaError = !altura ? "Por favor, completa tu altura en cm" : (h <= 50 || h > 260 ? "Introduce una altura válida (50–260 cm)" : "");
  const edadError = !edad ? "Por favor, completa tu edad en años" : (a < 18 || a > 120 ? "Introduce una edad adulta válida (18–120 años)" : "");

  const result = useMemo(() => {
    if (pesoError || alturaError || edadError) return null;
    const hm = h / 100;
    const imc = w / (hm * hm);
    const minW = 18.5 * hm * hm;
    const maxW = 24.9 * hm * hm;
    let categoria = "";
    let clasificacion = "";
    let interp = "";
    let recom = "";

    if (imc < 16) {
      categoria = "Bajo peso";
      clasificacion = "Delgadez severa (< 16,0)";
      interp = "Tu índice de masa corporal indica delgadez severa en hombres adultos. Se aconseja valoración médica nutricional.";
      recom = "Prioriza alimentos densos en nutrientes y consulta con un especialista en nutrición.";
    } else if (imc < 18.5) {
      categoria = "Bajo peso";
      clasificacion = "Delgadez moderada o leve (16,0 – 18,4)";
      interp = "Tu IMC se sitúa por debajo del rango saludable estándar en hombres adultos.";
      recom = "Incrementa gradualmente tu ingesta calórica con proteínas de calidad y entrenamiento de fuerza.";
    } else if (imc < 25) {
      categoria = "Peso normal";
      clasificacion = "Normopeso OMS (18,5 – 24,9)";
      interp = "Tu índice de masa corporal está dentro del rango saludable recomendado en hombres adultos.";
      recom = "Mantén una alimentación equilibrada, hidratación adecuada y actividad física regular.";
    } else if (imc < 30) {
      categoria = "Sobrepeso";
      clasificacion = "Preobesidad (25,0 – 29,9)";
      interp = "Tu IMC muestra un ligero exceso de peso respecto a tu estatura en hombres adultos.";
      recom = "Un déficit calórico moderado y ejercicio aeróbico y de fuerza ayudarán a volver al rango óptimo.";
    } else if (imc < 35) {
      categoria = "Obesidad";
      clasificacion = "Obesidad Grado I (30,0 – 34,9)";
      interp = "Tu resultado corresponde a obesidad grado I en hombres adultos, lo que eleva el riesgo cardiometabólico.";
      recom = "Busca acompañamiento profesional para diseñar un plan progresivo y sostenible de pérdida de grasa.";
    } else if (imc < 40) {
      categoria = "Obesidad";
      clasificacion = "Obesidad Grado II (35,0 – 39,9)";
      interp = "Tu resultado indica obesidad grado II en hombres adultos. Conviene seguimiento médico personalizado.";
      recom = "Consulta con un equipo médico y nutricional para abordar objetivos seguros a medio plazo.";
    } else {
      categoria = "Obesidad";
      clasificacion = "Obesidad Grado III (≥ 40,0)";
      interp = "Tu IMC corresponde a obesidad grado III en hombres adultos, requiriendo atención sanitaria especializada.";
      recom = "Acude a un especialista médico para evaluar el abordaje terapéutico más adecuado.";
    }

    let diffText = "Estás dentro de tu peso saludable (0,0 kg de cambio)";
    if (w < minW) {
      diffText = `Necesitas ganar +${(minW - w).toFixed(1)} kg para alcanzar el mínimo saludable`;
    } else if (w > maxW) {
      diffText = `Necesitas reducir -${(w - maxW).toFixed(1)} kg para entrar en el rango saludable`;
    }

    const pct = Math.min(100, Math.max(5, ((imc - 12) / (42 - 12)) * 100));

    return {
      imc: imc.toFixed(1),
      categoria,
      clasificacion,
      rangoSaludable: `${minW.toFixed(1)} kg – ${maxW.toFixed(1)} kg`,
      pesoMin: `${minW.toFixed(1)} kg`,
      pesoMax: `${maxW.toFixed(1)} kg`,
      diffText,
      interp,
      recom,
      pct,
    };
  }, [w, h, a, pesoError, alturaError, edadError]);

  const handleReset = () => {
    setPeso("");
    setAltura("");
    setEdad("");
  };

  return (
    <div className="imc-hombre-1">
      <h1 className="imc-hombre-2">Calculadora de IMC Hombre – Índice de Masa Corporal y Peso Ideal Masculino</h1>

      <section className="imc-hombre-3" aria-label="IMC para Hombres">
        <div className="imc-hombre-4">
          <div className="imc-hombre-5">
            <label htmlFor="imc-hombre-peso" className="imc-hombre-6">Peso (kg)</label>
            <input
              id="imc-hombre-peso"
              type="number"
              inputMode="decimal"
              placeholder="Ej. 68"
              value={peso}
              onChange={(e) => setPeso(e.target.value)}
              className="imc-hombre-7"
              aria-describedby="imc-hombre-peso-err"
            />
            <span id="imc-hombre-peso-err" className="imc-hombre-8" role="alert">{pesoError}</span>
          </div>

          <div className="imc-hombre-5">
            <label htmlFor="imc-hombre-altura" className="imc-hombre-6">Altura (cm)</label>
            <input
              id="imc-hombre-altura"
              type="number"
              inputMode="decimal"
              placeholder="Ej. 170"
              value={altura}
              onChange={(e) => setAltura(e.target.value)}
              className="imc-hombre-7"
              aria-describedby="imc-hombre-altura-err"
            />
            <span id="imc-hombre-altura-err" className="imc-hombre-8" role="alert">{alturaError}</span>
          </div>

          <div className="imc-hombre-5">
            <label htmlFor="imc-hombre-edad" className="imc-hombre-6">Edad (años)</label>
            <input
              id="imc-hombre-edad"
              type="number"
              inputMode="numeric"
              placeholder="Ej. 32"
              value={edad}
              onChange={(e) => setEdad(e.target.value)}
              className="imc-hombre-7"
              aria-describedby="imc-hombre-edad-err"
            />
            <span id="imc-hombre-edad-err" className="imc-hombre-8" role="alert">{edadError}</span>
          </div>
        </div>

        <div className="imc-hombre-9" role="note">
          <span>
            <strong>Advertencia especial:</strong> La clasificación estándar del IMC está diseñada para adultos. No se aplica directamente a niños, adolescentes ni mujeres embarazadas.
          </span>
        </div>

        {result && (
          <div className="imc-hombre-10" aria-live="polite">
            <div className="imc-hombre-11">
              <div>
                <div className="imc-hombre-12">Puntuación IMC</div>
                <div className="imc-hombre-13">{result.imc} kg/m²</div>
              </div>
              <span className="imc-hombre-14">{result.categoria}</span>
            </div>

            <div className="imc-hombre-19" aria-hidden="true">
              <div className="imc-hombre-20" style={{ width: `${result.pct}%` }} />
            </div>

            <div className="imc-hombre-15">
              <div className="imc-hombre-16">
                <div className="imc-hombre-17">Clasificación IMC</div>
                <div className="imc-hombre-18">{result.clasificacion}</div>
              </div>
              <div className="imc-hombre-16">
                <div className="imc-hombre-17">Rango de peso saludable</div>
                <div className="imc-hombre-18">{result.rangoSaludable}</div>
              </div>
              <div className="imc-hombre-16">
                <div className="imc-hombre-17">Peso mínimo saludable</div>
                <div className="imc-hombre-18">{result.pesoMin}</div>
              </div>
              <div className="imc-hombre-16">
                <div className="imc-hombre-17">Peso máximo saludable</div>
                <div className="imc-hombre-18">{result.pesoMax}</div>
              </div>
            </div>

            <div className="imc-hombre-21">
              <p><strong>Cambio de peso necesario:</strong> {result.diffText}</p>
              <p><strong>Interpretación:</strong> {result.interp}</p>
              <p><strong>Recomendación:</strong> {result.recom}</p>
            </div>

            

            <div className="imc-hombre-22">
              <button
                type="button"
                className="imc-hombre-23"
                onClick={() => copySummary(`IMC: ${result.imc} (${result.clasificacion}) | Rango saludable: ${result.rangoSaludable} | ${result.diffText}`)}
              >
                Copiar resultado
              </button>
              <button type="button" className="imc-hombre-24" onClick={handleReset}>
                Limpiar datos
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>También te pueden resultar útiles estas herramientas y guías:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/es/calculadora-indice-masa-corporal">Calculadora de IMC</a>
        <a href="/es/calculadora-imc-mujer">IMC para Mujeres</a>
        <a href="/es/indice-masa-corporal-infantil">IMC Infantil y Adolescentes</a>
        <a href="/es/indice-masa-corporal-adulto-mayor">IMC para Adultos Mayores</a>
        <a href="/es/calculadora-peso-ideal">Calculadora de Peso Ideal</a>
        <a href="/es/tabla-indice-masa-corporal">Tabla y Clasificación del IMC</a>
        <a href="/es/calculadora-porcentaje-grasa-corporal">Calculadora de Grasa Corporal</a>
        <a href="/es/calculadora-masa-muscular">Calculadora de Masa Muscular</a>
        <a href="/es/calculadora-deficit-calorico">Calculadora de Déficit Calórico</a>
      `),
          }}
        />
      </div>

            <article className="imc-hombre-26">
        <p>
          Nuestra herramienta gratuita de <strong>calcular imc hombre</strong> está diseñada para ofrecerte resultados instantáneos y precisos sin complicaciones. Si buscas calcular imc hombre, imc hombre, calculadora imc hombre, índice masa corporal hombre, índice de masa corporal masculino, aquí puedes obtener tu evaluación completa con solo introducir tus medidas reales, visualizando de inmediato tu puntuación, rango saludable y clasificación oficial.
        </p>
        <p>
          A diferencia de otras utilidades con formularios complejos, este sistema calcula automáticamente cada parámetro en cuanto completas los campos requeridos, manteniendo la privacidad total de tus datos en tu propio navegador y garantizando una lectura clara en cualquier dispositivo móvil o escritorio.
        </p>

        <h2 className="imc-hombre-27">Cómo usar esta herramienta paso a paso</h2>
        <p>
          Para realizar correctamente el proceso de imc hombre, introduce tus datos en las casillas superiores respetando las unidades indicadas (kilogramos y centímetros). Si dejas algún campo vacío o fuera de rango lógico, verás un aviso claro debajo de la casilla correspondiente para ayudarte a completarlo.
        </p>
        <p>
          En cuanto todos los datos necesarios estén completos, el panel de resultados aparecerá de forma automática mostrando tu índice principal, el intervalo recomendado para tu estatura y la diferencia exacta respecto al peso saludable de referencia, permitiéndote copiar el resumen con un solo toque.
        </p>

        <h2 className="imc-hombre-27">Características principales y ventajas clínicas</h2>
        <p>
          Esta plataforma integra criterios internacionales actualizados para conceptos como sacar imc hombre, calcular índice de masa corporal hombre, imc calculadora hombre, tabla imc hombre, tabla indice masa corporal hombre, peso ideal hombres, hombre peso ideal. Cada cálculo se ejecuta en milisegundos sin depender de servidores externos, ofreciendo una experiencia fluida, accesible y totalmente gratuita para el seguimiento personal de la salud.
        </p>
        <p>
          Además de mostrar el valor numérico principal, el sistema desglosa el peso mínimo y máximo saludable, el porcentaje relativo dentro de la escala de referencia y una interpretación educativa adaptada para ayudarte a comprender qué significa cada categoría en la práctica diaria.
        </p>

        <h2 className="imc-hombre-27">Interpretación práctica y ejemplos de uso</h2>
        <p>
          Comprender el significado de calcular imc hombre resulta especialmente útil cuando deseas evaluar tu estado físico actual antes de comenzar una rutina de ejercicio o ajustar tus hábitos alimentarios. Por ejemplo, conocer tu margen saludable permite establecer metas realistas y progresivas sin recurrir a dietas extremas.
        </p>
        <p>
          Recuerda que las fórmulas antropométricas estándar representan una herramienta de orientación general para adultos. En deportistas con elevada masa muscular, personas mayores o etapas fisiológicas especiales, conviene analizar estos valores junto con la composición corporal y el consejo de un profesional sanitario.
        </p>

        <h2 className="imc-hombre-27">Preguntas frecuentes sobre IMC para Hombres</h2>
        <section className="imc-hombre-29" aria-label="Preguntas frecuentes">
          {esBmiMenFaqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="imc-hombre-30">
                <h3 className="imc-hombre-31">
                  <button
                    type="button"
                    className="imc-hombre-32"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{faq.question}</span>
                    <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && (
                  <div className="imc-hombre-33">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </article>

      {toast && (
        <div role="status" aria-live="polite" className="imc-hombre-25">
          {toast}
        </div>
      )}
    </div>
  );
}
