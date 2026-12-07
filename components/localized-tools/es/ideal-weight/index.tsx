"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { esIdealWeightFaqs } from "./faq";
import "./style.css";

export default function esIdealWeightTool() {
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
  const [sexo, setSexo] = useState<string>("");
  const [altura, setAltura] = useState<string>("");
  const [pesoActual, setPesoActual] = useState<string>("");

  const h = parseFloat(altura);
  const w = parseFloat(pesoActual);

  const sexoError = !sexo ? "Por favor, selecciona tu sexo" : "";
  const alturaError = !altura ? "Por favor, completa tu altura en cm" : (h < 120 || h > 250 ? "Introduce una altura válida (120–250 cm)" : "");
  const pesoError = !pesoActual ? "Por favor, completa tu peso actual en kg" : (w < 25 || w > 350 ? "Introduce un peso válido (25–350 kg)" : "");

  const result = useMemo(() => {
    if (sexoError || alturaError || pesoError) return null;
    const hm = h / 100;
    const inchesOver60 = Math.max(0, (h - 152.4) / 2.54);
    const idealWeight = sexo === "hombre"
      ? 50 + 2.3 * inchesOver60
      : 45.5 + 2.3 * inchesOver60;

    const minW = 18.5 * hm * hm;
    const maxW = 24.9 * hm * hm;
    const imcActual = w / (hm * hm);
    const imcObjetivo = idealWeight / (hm * hm);
    const diff = w - idealWeight;

    let diffLabel = "Estás exactamente en tu peso ideal estimado";
    if (diff > 0.3) diffLabel = `-${diff.toFixed(1)} kg respecto a tu peso ideal estimado`;
    else if (diff < -0.3) diffLabel = `+${Math.abs(diff).toFixed(1)} kg respecto a tu peso ideal estimado`;

    const interp = `Para una estatura de ${h} cm, tu peso ideal estimado mediante fórmula clínica es de ${idealWeight.toFixed(1)} kg, situándose dentro de un intervalo saludable general entre ${minW.toFixed(1)} kg y ${maxW.toFixed(1)} kg.`;

    return {
      ideal: `${idealWeight.toFixed(1)} kg`,
      rangoSaludable: `${minW.toFixed(1)} kg – ${maxW.toFixed(1)} kg`,
      diffLabel,
      imcActual: `${imcActual.toFixed(1)} kg/m²`,
      imcObjetivo: `${imcObjetivo.toFixed(1)} kg/m²`,
      pesoMin: `${minW.toFixed(1)} kg`,
      pesoMax: `${maxW.toFixed(1)} kg`,
      interp,
    };
  }, [sexo, h, w, sexoError, alturaError, pesoError]);

  return (
    <div className="peso-ideal-1">
      <h1 className="peso-ideal-2">Calculadora de Peso Ideal por Altura – Descubre Cuánto Debes Pesar</h1>

      <section className="peso-ideal-3" aria-label="Calculadora de Peso Ideal">
        <div className="peso-ideal-4">
          <div className="peso-ideal-5">
            <label htmlFor="peso-ideal-sexo" className="peso-ideal-6">Sexo</label>
            <select id="peso-ideal-sexo" value={sexo} onChange={(e) => setSexo(e.target.value)} className="peso-ideal-7">
              <option value="">Selecciona tu sexo</option>
              <option value="mujer">Mujer</option>
              <option value="hombre">Hombre</option>
            </select>
            <span className="peso-ideal-8" role="alert">{sexoError}</span>
          </div>

          <div className="peso-ideal-5">
            <label htmlFor="peso-ideal-altura" className="peso-ideal-6">Altura (cm)</label>
            <input id="peso-ideal-altura" type="number" placeholder="Ej. 168" value={altura} onChange={(e) => setAltura(e.target.value)} className="peso-ideal-7" />
            <span className="peso-ideal-8" role="alert">{alturaError}</span>
          </div>

          <div className="peso-ideal-5">
            <label htmlFor="peso-ideal-peso" className="peso-ideal-6">Peso actual (kg)</label>
            <input id="peso-ideal-peso" type="number" placeholder="Ej. 65" value={pesoActual} onChange={(e) => setPesoActual(e.target.value)} className="peso-ideal-7" />
            <span className="peso-ideal-8" role="alert">{pesoError}</span>
          </div>
        </div>

        <div className="peso-ideal-9" role="note">
          <span>
            <strong>Advertencia especial:</strong> El peso ideal estimado sirve como referencia para población adulta general y no aplica a niños, embarazadas ni deportistas de alta masa muscular.
          </span>
        </div>

        {result && (
          <div className="peso-ideal-10" aria-live="polite">
            <div className="peso-ideal-11">
              <div>
                <div className="peso-ideal-12">Peso Ideal Estimado</div>
                <div className="peso-ideal-13">{result.ideal}</div>
              </div>
              <span className="peso-ideal-14">Rango: {result.rangoSaludable}</span>
            </div>

            <div className="peso-ideal-15">
              <div className="peso-ideal-16">
                <div className="peso-ideal-17">Diferencia de peso</div>
                <div className="peso-ideal-18">{result.diffLabel}</div>
              </div>
              <div className="peso-ideal-16">
                <div className="peso-ideal-17">IMC Actual</div>
                <div className="peso-ideal-18">{result.imcActual}</div>
              </div>
              <div className="peso-ideal-16">
                <div className="peso-ideal-17">IMC Objetivo</div>
                <div className="peso-ideal-18">{result.imcObjetivo}</div>
              </div>
              <div className="peso-ideal-16">
                <div className="peso-ideal-17">Mínimo / Máximo saludable</div>
                <div className="peso-ideal-18">{result.pesoMin} / {result.pesoMax}</div>
              </div>
            </div>

            <div className="peso-ideal-21">
              <p><strong>Interpretación:</strong> {result.interp}</p>
            </div>

            <div className="peso-ideal-22">
              <button type="button" className="peso-ideal-23" onClick={() => copySummary(`Peso Ideal Estimado: ${result.ideal} | Rango saludable: ${result.rangoSaludable} | ${result.diffLabel}`)}>
                Copiar resultado
              </button>
              <button type="button" className="peso-ideal-24" onClick={() => { setSexo(""); setAltura(""); setPesoActual(""); }}>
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
        <a href="/es/calculadora-imc-hombre">IMC para Hombres</a>
        <a href="/es/indice-masa-corporal-infantil">IMC Infantil y Adolescentes</a>
        <a href="/es/indice-masa-corporal-adulto-mayor">IMC para Adultos Mayores</a>
        <a href="/es/tabla-indice-masa-corporal">Tabla y Clasificación del IMC</a>
        <a href="/es/calculadora-porcentaje-grasa-corporal">Calculadora de Grasa Corporal</a>
        <a href="/es/calculadora-masa-muscular">Calculadora de Masa Muscular</a>
        <a href="/es/calculadora-deficit-calorico">Calculadora de Déficit Calórico</a>
      `),
          }}
        />
      </div>

            <article className="peso-ideal-26">
        <p>
          Nuestra herramienta gratuita de <strong>calcular peso ideal</strong> está diseñada para ofrecerte resultados instantáneos y precisos sin complicaciones. Si buscas calcular peso ideal, calculadora de peso ideal, peso ideal por altura, peso ideal segun altura, peso ideal segun estatura, aquí puedes obtener tu evaluación completa con solo introducir tus medidas reales, visualizando de inmediato tu puntuación, rango saludable y clasificación oficial.
        </p>
        <p>
          A diferencia de otras utilidades con formularios complejos, este sistema calcula automáticamente cada parámetro en cuanto completas los campos requeridos, manteniendo la privacidad total de tus datos en tu propio navegador y garantizando una lectura clara en cualquier dispositivo móvil o escritorio.
        </p>

        <h2 className="peso-ideal-27">Cómo usar esta herramienta paso a paso</h2>
        <p>
          Para realizar correctamente el proceso de calculadora de peso ideal, introduce tus datos en las casillas superiores respetando las unidades indicadas (kilogramos y centímetros). Si dejas algún campo vacío o fuera de rango lógico, verás un aviso claro debajo de la casilla correspondiente para ayudarte a completarlo.
        </p>
        <p>
          En cuanto todos los datos necesarios estén completos, el panel de resultados aparecerá de forma automática mostrando tu índice principal, el intervalo recomendado para tu estatura y la diferencia exacta respecto al peso saludable de referencia, permitiéndote copiar el resumen con un solo toque.
        </p>

        <h2 className="peso-ideal-27">Características principales y ventajas clínicas</h2>
        <p>
          Esta plataforma integra criterios internacionales actualizados para conceptos como peso ideal por estatura, peso ideal para la altura, calcular peso ideal mujer, sacar el peso ideal, mi peso ideal, cuál es mi peso ideal, según mi altura cuanto debo pesar, peso y altura ideal, peso segun altura, peso segun estatura, formula de peso ideal. Cada cálculo se ejecuta en milisegundos sin depender de servidores externos, ofreciendo una experiencia fluida, accesible y totalmente gratuita para el seguimiento personal de la salud.
        </p>
        <p>
          Además de mostrar el valor numérico principal, el sistema desglosa el peso mínimo y máximo saludable, el porcentaje relativo dentro de la escala de referencia y una interpretación educativa adaptada para ayudarte a comprender qué significa cada categoría en la práctica diaria.
        </p>

        <h2 className="peso-ideal-27">Interpretación práctica y ejemplos de uso</h2>
        <p>
          Comprender el significado de calcular peso ideal resulta especialmente útil cuando deseas evaluar tu estado físico actual antes de comenzar una rutina de ejercicio o ajustar tus hábitos alimentarios. Por ejemplo, conocer tu margen saludable permite establecer metas realistas y progresivas sin recurrir a dietas extremas.
        </p>
        <p>
          Recuerda que las fórmulas antropométricas estándar representan una herramienta de orientación general para adultos. En deportistas con elevada masa muscular, personas mayores o etapas fisiológicas especiales, conviene analizar estos valores junto con la composición corporal y el consejo de un profesional sanitario.
        </p>

        <h2 className="peso-ideal-27">Preguntas frecuentes sobre Calculadora de Peso Ideal</h2>
        <section className="peso-ideal-29" aria-label="Preguntas frecuentes">
          {esIdealWeightFaqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="peso-ideal-30">
                <h3 className="peso-ideal-31">
                  <button
                    type="button"
                    className="peso-ideal-32"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{faq.question}</span>
                    <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && (
                  <div className="peso-ideal-33">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </article>

      {toast && (
        <div role="status" aria-live="polite" className="peso-ideal-25">
          {toast}
        </div>
      )}
    </div>
  );
}
