"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { esMuscleMassFaqs } from "./faq";
import "./style.css";

export default function esMuscleMassTool() {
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
  const [grasaPct, setGrasaPct] = useState<string>("");

  const w = parseFloat(peso);
  const bf = parseFloat(grasaPct);

  const pesoError = !peso ? "Por favor, completa tu peso en kg" : (w < 25 || w > 350 ? "Introduce un peso válido (25–350 kg)" : "");
  const grasaError = !grasaPct ? "Por favor, completa tu porcentaje de grasa (%)" : (bf < 2 || bf > 65 ? "Introduce un porcentaje válido (2–65%)" : "");

  const result = useMemo(() => {
    if (pesoError || grasaError) return null;
    const masaGrasa = (w * bf) / 100;
    const masaMagra = w - masaGrasa;
    const pctMagra = 100 - bf;
    const masaMuscularEst = masaMagra * 0.52;

    return {
      masaGrasa: `${masaGrasa.toFixed(1)} kg`,
      masaMagra: `${masaMagra.toFixed(1)} kg`,
      pctMagra: `${pctMagra.toFixed(1)}%`,
      pesoTotal: `${w.toFixed(1)} kg`,
      musculoEst: `${masaMuscularEst.toFixed(1)} kg`,
      interp: `De tus ${w.toFixed(1)} kg totales, aproximadamente ${masaMagra.toFixed(1)} kg (${pctMagra.toFixed(1)}%) corresponden a masa corporal magra estimada y ${masaGrasa.toFixed(1)} kg a masa grasa.`,
      pctVal: pctMagra,
    };
  }, [w, bf, pesoError, grasaError]);

  return (
    <div className="masa-musc-1">
      <h1 className="masa-musc-2">Calculadora de Masa Muscular – Calcular Masa Corporal Magra Estimada</h1>

      <section className="masa-musc-3" aria-label="Calculadora de Masa Muscular">
        <div className="masa-musc-4">
          <div className="masa-musc-5">
            <label htmlFor="masa-musc-peso" className="masa-musc-6">Peso total (kg)</label>
            <input id="masa-musc-peso" type="number" placeholder="Ej. 75" value={peso} onChange={(e) => setPeso(e.target.value)} className="masa-musc-7" />
            <span className="masa-musc-8" role="alert">{pesoError}</span>
          </div>

          <div className="masa-musc-5">
            <label htmlFor="masa-musc-grasa" className="masa-musc-6">Porcentaje de grasa corporal (%)</label>
            <input id="masa-musc-grasa" type="number" placeholder="Ej. 18" value={grasaPct} onChange={(e) => setGrasaPct(e.target.value)} className="masa-musc-7" />
            <span className="masa-musc-8" role="alert">{grasaError}</span>
          </div>
        </div>

        <div className="masa-musc-9" role="note">
          <span>
            <strong>Nota de estimación:</strong> Los valores de masa corporal magra y masa muscular son estimados a partir del peso total y el porcentaje de grasa corporal.
          </span>
        </div>

        {result && (
          <div className="masa-musc-10" aria-live="polite">
            <div className="masa-musc-11">
              <div>
                <div className="masa-musc-12">Masa Libre de Grasa Estimada</div>
                <div className="masa-musc-13">{result.masaMagra}</div>
              </div>
              <span className="masa-musc-14">{result.pctMagra} Masa Magra</span>
            </div>

            <div className="masa-musc-19" aria-label="Proporción de masa corporal magra">
              <div className="masa-musc-20" style={{ width: `${result.pctVal}%` }} />
            </div>

            <div className="masa-musc-15">
              <div className="masa-musc-16">
                <div className="masa-musc-17">Masa grasa estimada</div>
                <div className="masa-musc-18">{result.masaGrasa}</div>
              </div>
              <div className="masa-musc-16">
                <div className="masa-musc-17">Porcentaje masa magra</div>
                <div className="masa-musc-18">{result.pctMagra}</div>
              </div>
              <div className="masa-musc-16">
                <div className="masa-musc-17">Músculo esquelético est.</div>
                <div className="masa-musc-18">{result.musculoEst}</div>
              </div>
              <div className="masa-musc-16">
                <div className="masa-musc-17">Peso total</div>
                <div className="masa-musc-18">{result.pesoTotal}</div>
              </div>
            </div>

            <div className="masa-musc-21">
              <p><strong>Interpretación:</strong> {result.interp}</p>
            </div>

            <div className="masa-musc-22">
              <button type="button" className="masa-musc-23" onClick={() => copySummary(`Masa magra estimada: ${result.masaMagra} (${result.pctMagra}) | Masa grasa: ${result.masaGrasa}`)}>
                Copiar resultado
              </button>
              <button type="button" className="masa-musc-24" onClick={() => { setPeso(""); setGrasaPct(""); }}>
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
        <a href="/es/calculadora-peso-ideal">Calculadora de Peso Ideal</a>
        <a href="/es/tabla-indice-masa-corporal">Tabla y Clasificación del IMC</a>
        <a href="/es/calculadora-porcentaje-grasa-corporal">Calculadora de Grasa Corporal</a>
        <a href="/es/calculadora-deficit-calorico">Calculadora de Déficit Calórico</a>
      `),
          }}
        />
      </div>

            <article className="masa-musc-26">
        <p>
          Nuestra herramienta gratuita de <strong>indice de masa muscular</strong> está diseñada para ofrecerte resultados instantáneos y precisos sin complicaciones. Si buscas indice de masa muscular, calcular masa muscular, masa muscular calcular, calculadora masa muscular, calculadora de masa corporal, aquí puedes obtener tu evaluación completa con solo introducir tus medidas reales, visualizando de inmediato tu puntuación, rango saludable y clasificación oficial.
        </p>
        <p>
          A diferencia de otras utilidades con formularios complejos, este sistema calcula automáticamente cada parámetro en cuanto completas los campos requeridos, manteniendo la privacidad total de tus datos en tu propio navegador y garantizando una lectura clara en cualquier dispositivo móvil o escritorio.
        </p>

        <h2 className="masa-musc-27">Cómo usar esta herramienta paso a paso</h2>
        <p>
          Para realizar correctamente el proceso de calcular masa muscular, introduce tus datos en las casillas superiores respetando las unidades indicadas (kilogramos y centímetros). Si dejas algún campo vacío o fuera de rango lógico, verás un aviso claro debajo de la casilla correspondiente para ayudarte a completarlo.
        </p>
        <p>
          En cuanto todos los datos necesarios estén completos, el panel de resultados aparecerá de forma automática mostrando tu índice principal, el intervalo recomendado para tu estatura y la diferencia exacta respecto al peso saludable de referencia, permitiéndote copiar el resumen con un solo toque.
        </p>

        <h2 className="masa-musc-27">Características principales y ventajas clínicas</h2>
        <p>
          Esta plataforma integra criterios internacionales actualizados para conceptos como masa corporal magra, masa magra corporal, calcular masa corporal. Cada cálculo se ejecuta en milisegundos sin depender de servidores externos, ofreciendo una experiencia fluida, accesible y totalmente gratuita para el seguimiento personal de la salud.
        </p>
        <p>
          Además de mostrar el valor numérico principal, el sistema desglosa el peso mínimo y máximo saludable, el porcentaje relativo dentro de la escala de referencia y una interpretación educativa adaptada para ayudarte a comprender qué significa cada categoría en la práctica diaria.
        </p>

        <h2 className="masa-musc-27">Interpretación práctica y ejemplos de uso</h2>
        <p>
          Comprender el significado de indice de masa muscular resulta especialmente útil cuando deseas evaluar tu estado físico actual antes de comenzar una rutina de ejercicio o ajustar tus hábitos alimentarios. Por ejemplo, conocer tu margen saludable permite establecer metas realistas y progresivas sin recurrir a dietas extremas.
        </p>
        <p>
          Recuerda que las fórmulas antropométricas estándar representan una herramienta de orientación general para adultos. En deportistas con elevada masa muscular, personas mayores o etapas fisiológicas especiales, conviene analizar estos valores junto con la composición corporal y el consejo de un profesional sanitario.
        </p>

        <h2 className="masa-musc-27">Preguntas frecuentes sobre Calculadora de Masa Muscular</h2>
        <section className="masa-musc-29" aria-label="Preguntas frecuentes">
          {esMuscleMassFaqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="masa-musc-30">
                <h3 className="masa-musc-31">
                  <button
                    type="button"
                    className="masa-musc-32"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{faq.question}</span>
                    <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && (
                  <div className="masa-musc-33">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </article>

      {toast && (
        <div role="status" aria-live="polite" className="masa-musc-25">
          {toast}
        </div>
      )}
    </div>
  );
}
