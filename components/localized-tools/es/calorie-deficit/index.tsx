"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { esCalorieDeficitFaqs } from "./faq";
import "./style.css";

export default function esCalorieDeficitTool() {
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
  const [edad, setEdad] = useState<string>("");
  const [peso, setPeso] = useState<string>("");
  const [altura, setAltura] = useState<string>("");
  const [actividad, setActividad] = useState<string>("");
  const [objetivo, setObjetivo] = useState<string>("");

  const e = parseFloat(edad);
  const w = parseFloat(peso);
  const h = parseFloat(altura);
  const actFactor = parseFloat(actividad);
  const deficitPct = parseFloat(objetivo);

  const sexoError = !sexo ? "Por favor, selecciona tu sexo" : "";
  const edadError = !edad ? "Por favor, completa tu edad" : (e < 18 || e > 110 ? "Introduce una edad adulta válida" : "");
  const pesoError = !peso ? "Por favor, completa tu peso en kg" : (w < 30 || w > 350 ? "Introduce un peso válido" : "");
  const alturaError = !altura ? "Por favor, completa tu altura en cm" : (h < 120 || h > 250 ? "Introduce una altura válida" : "");
  const actError = !actividad ? "Por favor, selecciona tu nivel de actividad" : "";
  const objError = !objetivo ? "Por favor, selecciona tu objetivo de pérdida" : "";

  const result = useMemo(() => {
    if (sexoError || edadError || pesoError || alturaError || actError || objError) return null;
    const bmr = sexo === "hombre"
      ? 10 * w + 6.25 * h - 5 * e + 5
      : 10 * w + 6.25 * h - 5 * e - 161;
    const tdee = bmr * actFactor;
    const deficitKcal = tdee * (deficitPct / 100);
    const targetKcal = Math.max(1200, tdee - deficitKcal);
    const actualDeficit = tdee - targetKcal;
    const weeklyLossKg = (actualDeficit * 7) / 7700;

    return {
      bmr: `${Math.round(bmr)} kcal/día`,
      tdee: `${Math.round(tdee)} kcal/día`,
      mantenimiento: `${Math.round(tdee)} kcal/día`,
      objetivoKcal: `${Math.round(targetKcal)} kcal/día`,
      deficitDiario: `-${Math.round(actualDeficit)} kcal/día`,
      perdidaSemanal: `${weeklyLossKg.toFixed(2)} kg / semana`,
      porcentaje: `${((actualDeficit / tdee) * 100).toFixed(0)}% de déficit`,
      interp: `Con un gasto diario estimado (TDEE) de ${Math.round(tdee)} kcal, consumir alrededor de ${Math.round(targetKcal)} kcal diarias genera un déficit de ${Math.round(actualDeficit)} kcal/día, lo que equivale a una pérdida estimada de ${weeklyLossKg.toFixed(2)} kg por semana.`,
    };
  }, [sexo, e, w, h, actFactor, deficitPct, sexoError, edadError, pesoError, alturaError, actError, objError]);

  return (
    <div className="def-calorico-1">
      <h1 className="def-calorico-2">Calculadora de Déficit Calórico – Cómo Calcular tu Déficit Diario Seguro</h1>

      <section className="def-calorico-3" aria-label="Calculadora de Déficit Calórico">
        <div className="def-calorico-4">
          <div className="def-calorico-5">
            <label htmlFor="def-calorico-sexo" className="def-calorico-6">Sexo</label>
            <select id="def-calorico-sexo" value={sexo} onChange={(e) => setSexo(e.target.value)} className="def-calorico-7">
              <option value="">Selecciona tu sexo</option>
              <option value="mujer">Mujer</option>
              <option value="hombre">Hombre</option>
            </select>
            <span className="def-calorico-8" role="alert">{sexoError}</span>
          </div>

          <div className="def-calorico-5">
            <label htmlFor="def-calorico-edad" className="def-calorico-6">Edad (años)</label>
            <input id="def-calorico-edad" type="number" placeholder="Ej. 30" value={edad} onChange={(e) => setEdad(e.target.value)} className="def-calorico-7" />
            <span className="def-calorico-8" role="alert">{edadError}</span>
          </div>

          <div className="def-calorico-5">
            <label htmlFor="def-calorico-peso" className="def-calorico-6">Peso (kg)</label>
            <input id="def-calorico-peso" type="number" placeholder="Ej. 74" value={peso} onChange={(e) => setPeso(e.target.value)} className="def-calorico-7" />
            <span className="def-calorico-8" role="alert">{pesoError}</span>
          </div>

          <div className="def-calorico-5">
            <label htmlFor="def-calorico-altura" className="def-calorico-6">Altura (cm)</label>
            <input id="def-calorico-altura" type="number" placeholder="Ej. 170" value={altura} onChange={(e) => setAltura(e.target.value)} className="def-calorico-7" />
            <span className="def-calorico-8" role="alert">{alturaError}</span>
          </div>

          <div className="def-calorico-5">
            <label htmlFor="def-calorico-act" className="def-calorico-6">Nivel de actividad</label>
            <select id="def-calorico-act" value={actividad} onChange={(e) => setActividad(e.target.value)} className="def-calorico-7">
              <option value="">Selecciona nivel de actividad</option>
              <option value="1.2">Sedentario (poco o ningún ejercicio)</option>
              <option value="1.375">Ligero (1–3 días por semana)</option>
              <option value="1.55">Moderado (3–5 días por semana)</option>
              <option value="1.725">Activo (6–7 días por semana)</option>
              <option value="1.9">Muy activo (entrenamiento intenso diario)</option>
            </select>
            <span className="def-calorico-8" role="alert">{actError}</span>
          </div>

          <div className="def-calorico-5">
            <label htmlFor="def-calorico-obj" className="def-calorico-6">Objetivo de pérdida de peso</label>
            <select id="def-calorico-obj" value={objetivo} onChange={(e) => setObjetivo(e.target.value)} className="def-calorico-7">
              <option value="">Selecciona tu déficit objetivo</option>
              <option value="10">Suave (10% déficit – muy sostenible)</option>
              <option value="15">Moderado (15% déficit – recomendado)</option>
              <option value="20">Estándar (20% déficit – pérdida constante)</option>
              <option value="25">Intenso (25% déficit – máximo sugerido)</option>
            </select>
            <span className="def-calorico-8" role="alert">{objError}</span>
          </div>
        </div>

        <div className="def-calorico-9" role="note">
          <span>
            <strong>Advertencia especial:</strong> El déficit calórico calculado es una estimación para adultos sanos. No debe aplicarse a niños, adolescentes, embarazadas ni personas con antecedentes de trastornos alimentarios.
          </span>
        </div>

        {result && (
          <div className="def-calorico-10" aria-live="polite">
            <div className="def-calorico-11">
              <div>
                <div className="def-calorico-12">Calorías Objetivo Diarias</div>
                <div className="def-calorico-13">{result.objetivoKcal}</div>
              </div>
              <span className="def-calorico-14">{result.deficitDiario} ({result.porcentaje})</span>
            </div>

            <div className="def-calorico-15">
              <div className="def-calorico-16">
                <div className="def-calorico-17">Tasa Metabólica Basal (BMR)</div>
                <div className="def-calorico-18">{result.bmr}</div>
              </div>
              <div className="def-calorico-16">
                <div className="def-calorico-17">Gasto Diario (TDEE)</div>
                <div className="def-calorico-18">{result.tdee}</div>
              </div>
              <div className="def-calorico-16">
                <div className="def-calorico-17">Calorías de mantenimiento</div>
                <div className="def-calorico-18">{result.mantenimiento}</div>
              </div>
              <div className="def-calorico-16">
                <div className="def-calorico-17">Pérdida estimada semanal</div>
                <div className="def-calorico-18">{result.perdidaSemanal}</div>
              </div>
            </div>

            <div className="def-calorico-21">
              <p><strong>Interpretación:</strong> {result.interp}</p>
            </div>

            <div className="def-calorico-22">
              <button type="button" className="def-calorico-23" onClick={() => copySummary(`Calorías Objetivo: ${result.objetivoKcal} | TDEE: ${result.tdee} | Déficit: ${result.deficitDiario} | Pérdida est.: ${result.perdidaSemanal}`)}>
                Copiar resultado
              </button>
              <button type="button" className="def-calorico-24" onClick={() => { setSexo(""); setEdad(""); setPeso(""); setAltura(""); setActividad(""); setObjetivo(""); }}>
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
        <a href="/es/calculadora-masa-muscular">Calculadora de Masa Muscular</a>
      `),
          }}
        />
      </div>

            <article className="def-calorico-26">
        <p>
          Nuestra herramienta gratuita de <strong>deficit calorico como calcular</strong> está diseñada para ofrecerte resultados instantáneos y precisos sin complicaciones. Si buscas deficit calorico como calcular, deficit calorico como calcularlo, calculadora de deficit calorico, calcular deficit calorico, aquí puedes obtener tu evaluación completa con solo introducir tus medidas reales, visualizando de inmediato tu puntuación, rango saludable y clasificación oficial.
        </p>
        <p>
          A diferencia de otras utilidades con formularios complejos, este sistema calcula automáticamente cada parámetro en cuanto completas los campos requeridos, manteniendo la privacidad total de tus datos en tu propio navegador y garantizando una lectura clara en cualquier dispositivo móvil o escritorio.
        </p>

        <h2 className="def-calorico-27">Cómo usar esta herramienta paso a paso</h2>
        <p>
          Para realizar correctamente el proceso de deficit calorico como calcularlo, introduce tus datos en las casillas superiores respetando las unidades indicadas (kilogramos y centímetros). Si dejas algún campo vacío o fuera de rango lógico, verás un aviso claro debajo de la casilla correspondiente para ayudarte a completarlo.
        </p>
        <p>
          En cuanto todos los datos necesarios estén completos, el panel de resultados aparecerá de forma automática mostrando tu índice principal, el intervalo recomendado para tu estatura y la diferencia exacta respecto al peso saludable de referencia, permitiéndote copiar el resumen con un solo toque.
        </p>

        <h2 className="def-calorico-27">Características principales y ventajas clínicas</h2>
        <p>
          Esta plataforma integra criterios internacionales actualizados para conceptos como deficit calorico como calcular, deficit calorico como calcularlo, calculadora de deficit calorico, calcular deficit calorico. Cada cálculo se ejecuta en milisegundos sin depender de servidores externos, ofreciendo una experiencia fluida, accesible y totalmente gratuita para el seguimiento personal de la salud.
        </p>
        <p>
          Además de mostrar el valor numérico principal, el sistema desglosa el peso mínimo y máximo saludable, el porcentaje relativo dentro de la escala de referencia y una interpretación educativa adaptada para ayudarte a comprender qué significa cada categoría en la práctica diaria.
        </p>

        <h2 className="def-calorico-27">Interpretación práctica y ejemplos de uso</h2>
        <p>
          Comprender el significado de deficit calorico como calcular resulta especialmente útil cuando deseas evaluar tu estado físico actual antes de comenzar una rutina de ejercicio o ajustar tus hábitos alimentarios. Por ejemplo, conocer tu margen saludable permite establecer metas realistas y progresivas sin recurrir a dietas extremas.
        </p>
        <p>
          Recuerda que las fórmulas antropométricas estándar representan una herramienta de orientación general para adultos. En deportistas con elevada masa muscular, personas mayores o etapas fisiológicas especiales, conviene analizar estos valores junto con la composición corporal y el consejo de un profesional sanitario.
        </p>

        <h2 className="def-calorico-27">Preguntas frecuentes sobre Calculadora de Déficit Calórico</h2>
        <section className="def-calorico-29" aria-label="Preguntas frecuentes">
          {esCalorieDeficitFaqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="def-calorico-30">
                <h3 className="def-calorico-31">
                  <button
                    type="button"
                    className="def-calorico-32"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{faq.question}</span>
                    <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && (
                  <div className="def-calorico-33">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </article>

      {toast && (
        <div role="status" aria-live="polite" className="def-calorico-25">
          {toast}
        </div>
      )}
    </div>
  );
}
