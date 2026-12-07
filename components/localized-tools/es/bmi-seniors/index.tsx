"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { esBmiSeniorsFaqs } from "./faq";
import "./style.css";

export default function esBmiSeniorsTool() {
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
  const [edad, setEdad] = useState<string>("");
  const [sexo, setSexo] = useState<string>("");
  const [peso, setPeso] = useState<string>("");
  const [altura, setAltura] = useState<string>("");

  const e = parseFloat(edad);
  const w = parseFloat(peso);
  const h = parseFloat(altura);

  const edadError = !edad ? "Por favor, completa tu edad (60+ años)" : (e < 60 || e > 120 ? "Introduce una edad de adulto mayor (60–120 años)" : "");
  const sexoError = !sexo ? "Por favor, selecciona el sexo" : "";
  const pesoError = !peso ? "Por favor, completa tu peso en kg" : (w <= 20 || w > 300 ? "Introduce un peso válido (20–300 kg)" : "");
  const alturaError = !altura ? "Por favor, completa tu altura en cm" : (h <= 100 || h > 240 ? "Introduce una altura válida (100–240 cm)" : "");

  const result = useMemo(() => {
    if (edadError || sexoError || pesoError || alturaError) return null;
    const hm = h / 100;
    const imc = w / (hm * hm);
    const minW = 23.0 * hm * hm;
    const maxW = 27.9 * hm * hm;

    let clasificacion = "";
    let interp = "";
    let recom = "";

    if (imc < 23.0) {
      clasificacion = "Peso insuficiente en adulto mayor (< 23,0)";
      interp = "En adultos mayores de 60 años, un IMC inferior a 23,0 se asocia con mayor riesgo de fragilidad y pérdida de masa muscular.";
      recom = "Asegura un aporte óptimo de proteínas, vitamina D y ejercicios de fuerza adaptados bajo supervisión médica.";
    } else if (imc <= 27.9) {
      clasificacion = "Rango normal protector geriátrico (23,0 – 27,9)";
      interp = "Tu IMC se sitúa dentro del rango saludable protector recomendado para personas mayores.";
      recom = "Mantén una dieta mediterránea equilibrada, buena hidratación y actividad física diaria para conservar la autonomía.";
    } else if (imc < 32.0) {
      clasificacion = "Sobrepeso moderado en adulto mayor (28,0 – 31,9)";
      interp = "Ligero exceso ponderal respecto al rango geriátrico de referencia.";
      recom = "Evita dietas restrictivas bruscas; prioriza caminar a diario y mejorar la calidad nutricional.";
    } else {
      clasificacion = "Obesidad en adulto mayor (≥ 32,0)";
      interp = "El IMC elevado puede sobrecargar las articulaciones y aumentar el riesgo cardiovascular.";
      recom = "Consulta con tu médico geriatra para un plan seguro que preserve la masa magra mientras reduces grasa.";
    }

    let diffText = "Dentro del rango protector (0,0 kg de cambio)";
    if (w < minW) {
      diffText = `Se recomienda ganar +${(minW - w).toFixed(1)} kg para alcanzar el umbral protector`;
    } else if (w > maxW) {
      diffText = `Margen recomendado de reducción: -${(w - maxW).toFixed(1)} kg`;
    }

    return {
      imc: imc.toFixed(1),
      clasificacion,
      rangoPeso: `${minW.toFixed(1)} kg – ${maxW.toFixed(1)} kg`,
      pesoMin: `${minW.toFixed(1)} kg`,
      pesoMax: `${maxW.toFixed(1)} kg`,
      diffText,
      interp,
      recom,
      pct: Math.min(100, Math.max(8, ((imc - 16) / 24) * 100)),
    };
  }, [e, sexo, w, h, edadError, sexoError, pesoError, alturaError]);

  return (
    <div className="imc-mayor-1">
      <h1 className="imc-mayor-2">Calculadora de IMC Adulto Mayor – Índice de Masa Corporal y Valores Normales</h1>

      <section className="imc-mayor-3" aria-label="IMC para Adultos Mayores">
        <div className="imc-mayor-4">
          <div className="imc-mayor-5">
            <label htmlFor="imc-mayor-edad" className="imc-mayor-6">Edad (años: 60+)</label>
            <input id="imc-mayor-edad" type="number" placeholder="Ej. 68" value={edad} onChange={(e) => setEdad(e.target.value)} className="imc-mayor-7" />
            <span className="imc-mayor-8" role="alert">{edadError}</span>
          </div>

          <div className="imc-mayor-5">
            <label htmlFor="imc-mayor-sexo" className="imc-mayor-6">Sexo</label>
            <select id="imc-mayor-sexo" value={sexo} onChange={(e) => setSexo(e.target.value)} className="imc-mayor-7">
              <option value="">Selecciona sexo</option>
              <option value="mujer">Mujer</option>
              <option value="hombre">Hombre</option>
            </select>
            <span className="imc-mayor-8" role="alert">{sexoError}</span>
          </div>

          <div className="imc-mayor-5">
            <label htmlFor="imc-mayor-peso" className="imc-mayor-6">Peso (kg)</label>
            <input id="imc-mayor-peso" type="number" placeholder="Ej. 72" value={peso} onChange={(e) => setPeso(e.target.value)} className="imc-mayor-7" />
            <span className="imc-mayor-8" role="alert">{pesoError}</span>
          </div>

          <div className="imc-mayor-5">
            <label htmlFor="imc-mayor-altura" className="imc-mayor-6">Altura (cm)</label>
            <input id="imc-mayor-altura" type="number" placeholder="Ej. 166" value={altura} onChange={(e) => setAltura(e.target.value)} className="imc-mayor-7" />
            <span className="imc-mayor-8" role="alert">{alturaError}</span>
          </div>
        </div>

        <div className="imc-mayor-9" role="note">
          <span>
            <strong>Nota geriátrica:</strong> En adultos mayores de 60–65 años, los criterios clínicos sitúan el rango normal protector entre 23,0 y 27,9 kg/m² para prevenir la sarcopenia y la fragilidad.
          </span>
        </div>

        {result && (
          <div className="imc-mayor-10" aria-live="polite">
            <div className="imc-mayor-11">
              <div>
                <div className="imc-mayor-12">IMC Adulto Mayor</div>
                <div className="imc-mayor-13">{result.imc} kg/m²</div>
              </div>
              <span className="imc-mayor-14">{result.clasificacion}</span>
            </div>

            <div className="imc-mayor-19" aria-hidden="true">
              <div className="imc-mayor-20" style={{ width: `${result.pct}%` }} />
            </div>

            <div className="imc-mayor-15">
              <div className="imc-mayor-16">
                <div className="imc-mayor-17">Rango protector (23–27,9)</div>
                <div className="imc-mayor-18">{result.rangoPeso}</div>
              </div>
              <div className="imc-mayor-16">
                <div className="imc-mayor-17">Peso mínimo protector</div>
                <div className="imc-mayor-18">{result.pesoMin}</div>
              </div>
              <div className="imc-mayor-16">
                <div className="imc-mayor-17">Peso máximo protector</div>
                <div className="imc-mayor-18">{result.pesoMax}</div>
              </div>
              <div className="imc-mayor-16">
                <div className="imc-mayor-17">Diferencia de peso</div>
                <div className="imc-mayor-18">{result.diffText}</div>
              </div>
            </div>

            <div className="imc-mayor-21">
              <p><strong>Interpretación según edad:</strong> {result.interp}</p>
              <p><strong>Recomendación:</strong> {result.recom}</p>
            </div>

            <div className="imc-mayor-22">
              <button type="button" className="imc-mayor-23" onClick={() => copySummary(`IMC Adulto Mayor: ${result.imc} | ${result.clasificacion} | Rango: ${result.rangoPeso}`)}>
                Copiar resultado
              </button>
              <button type="button" className="imc-mayor-24" onClick={() => { setEdad(""); setSexo(""); setPeso(""); setAltura(""); }}>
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
        <a href="/es/calculadora-peso-ideal">Calculadora de Peso Ideal</a>
        <a href="/es/tabla-indice-masa-corporal">Tabla y Clasificación del IMC</a>
        <a href="/es/calculadora-porcentaje-grasa-corporal">Calculadora de Grasa Corporal</a>
        <a href="/es/calculadora-masa-muscular">Calculadora de Masa Muscular</a>
        <a href="/es/calculadora-deficit-calorico">Calculadora de Déficit Calórico</a>
      `),
          }}
        />
      </div>

            <article className="imc-mayor-26">
        <p>
          Nuestra herramienta gratuita de <strong>imc adulto mayor</strong> está diseñada para ofrecerte resultados instantáneos y precisos sin complicaciones. Si buscas imc adulto mayor, índice de masa corporal adulto mayor, calculadora imc adultos, imc adulto, imc calculadora adulto, aquí puedes obtener tu evaluación completa con solo introducir tus medidas reales, visualizando de inmediato tu puntuación, rango saludable y clasificación oficial.
        </p>
        <p>
          A diferencia de otras utilidades con formularios complejos, este sistema calcula automáticamente cada parámetro en cuanto completas los campos requeridos, manteniendo la privacidad total de tus datos en tu propio navegador y garantizando una lectura clara en cualquier dispositivo móvil o escritorio.
        </p>

        <h2 className="imc-mayor-27">Cómo usar esta herramienta paso a paso</h2>
        <p>
          Para realizar correctamente el proceso de índice de masa corporal adulto mayor, introduce tus datos en las casillas superiores respetando las unidades indicadas (kilogramos y centímetros). Si dejas algún campo vacío o fuera de rango lógico, verás un aviso claro debajo de la casilla correspondiente para ayudarte a completarlo.
        </p>
        <p>
          En cuanto todos los datos necesarios estén completos, el panel de resultados aparecerá de forma automática mostrando tu índice principal, el intervalo recomendado para tu estatura y la diferencia exacta respecto al peso saludable de referencia, permitiéndote copiar el resumen con un solo toque.
        </p>

        <h2 className="imc-mayor-27">Características principales y ventajas clínicas</h2>
        <p>
          Esta plataforma integra criterios internacionales actualizados para conceptos como calculador de imc adultos, imc valores normales, imc normal, índice de masa corporal normal. Cada cálculo se ejecuta en milisegundos sin depender de servidores externos, ofreciendo una experiencia fluida, accesible y totalmente gratuita para el seguimiento personal de la salud.
        </p>
        <p>
          Además de mostrar el valor numérico principal, el sistema desglosa el peso mínimo y máximo saludable, el porcentaje relativo dentro de la escala de referencia y una interpretación educativa adaptada para ayudarte a comprender qué significa cada categoría en la práctica diaria.
        </p>

        <h2 className="imc-mayor-27">Interpretación práctica y ejemplos de uso</h2>
        <p>
          Comprender el significado de imc adulto mayor resulta especialmente útil cuando deseas evaluar tu estado físico actual antes de comenzar una rutina de ejercicio o ajustar tus hábitos alimentarios. Por ejemplo, conocer tu margen saludable permite establecer metas realistas y progresivas sin recurrir a dietas extremas.
        </p>
        <p>
          Recuerda que las fórmulas antropométricas estándar representan una herramienta de orientación general para adultos. En deportistas con elevada masa muscular, personas mayores o etapas fisiológicas especiales, conviene analizar estos valores junto con la composición corporal y el consejo de un profesional sanitario.
        </p>

        <h2 className="imc-mayor-27">Preguntas frecuentes sobre IMC para Adultos Mayores</h2>
        <section className="imc-mayor-29" aria-label="Preguntas frecuentes">
          {esBmiSeniorsFaqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="imc-mayor-30">
                <h3 className="imc-mayor-31">
                  <button
                    type="button"
                    className="imc-mayor-32"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{faq.question}</span>
                    <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && (
                  <div className="imc-mayor-33">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </article>

      {toast && (
        <div role="status" aria-live="polite" className="imc-mayor-25">
          {toast}
        </div>
      )}
    </div>
  );
}
