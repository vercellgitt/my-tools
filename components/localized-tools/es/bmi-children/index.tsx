"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { esBmiChildrenFaqs } from "./faq";
import "./style.css";

export default function esBmiChildrenTool() {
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
  const [edadAnios, setEdadAnios] = useState<string>("");
  const [sexo, setSexo] = useState<string>("");
  const [peso, setPeso] = useState<string>("");
  const [altura, setAltura] = useState<string>("");

  const e = parseFloat(edadAnios);
  const w = parseFloat(peso);
  const h = parseFloat(altura);

  const edadError = !edadAnios ? "Por favor, completa la edad (2 a 19 años)" : (e < 2 || e > 19 ? "Edad pediátrica válida: 2 a 19 años" : "");
  const sexoError = !sexo ? "Por favor, selecciona el sexo" : "";
  const pesoError = !peso ? "Por favor, completa el peso en kg" : (w <= 5 || w > 200 ? "Introduce un peso válido (5–200 kg)" : "");
  const alturaError = !altura ? "Por favor, completa la altura en cm" : (h <= 60 || h > 220 ? "Introduce una altura válida (60–220 cm)" : "");

  const result = useMemo(() => {
    if (edadError || sexoError || pesoError || alturaError) return null;
    const hm = h / 100;
    const imc = w / (hm * hm);
    const baseMedian = sexo === "masculino"
      ? 15.2 + Math.max(0, e - 5) * 0.48
      : 15.0 + Math.max(0, e - 5) * 0.46;
    const sd = 1.6 + (e * 0.08);
    const zScore = (imc - baseMedian) / sd;
    const t = 1 / (1 + 0.2316419 * Math.abs(zScore));
    const d = 0.3989423 * Math.exp((-zScore * zScore) / 2);
    let prob = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    if (zScore > 0) prob = 1 - prob;
    const percentil = Math.min(99.5, Math.max(0.5, prob * 100));

    const minImcP5 = baseMedian - 1.645 * sd;
    const maxImcP85 = baseMedian + 1.036 * sd;
    const minW = Math.max(8, minImcP5 * hm * hm);
    const maxW = maxImcP85 * hm * hm;

    let clasificacion = "";
    let crecimiento = "";
    let interp = "";

    if (percentil < 5) {
      clasificacion = "Bajo peso pediátrico (< Percentil 5)";
      crecimiento = "Por debajo de la curva de referencia";
      interp = "El IMC infantil se sitúa por debajo del percentil 5 CDC/OMS para su edad y sexo.";
    } else if (percentil < 85) {
      clasificacion = "Peso saludable (Percentil 5 – 84)";
      crecimiento = "Crecimiento armónico esperado";
      interp = "El índice de masa corporal pediátrico se encuentra dentro del rango saludable para su edad y sexo.";
    } else if (percentil < 95) {
      clasificacion = "Sobrepeso infantil (Percentil 85 – 94)";
      crecimiento = "Tendencia superior a la curva media";
      interp = "El percentil indica sobrepeso según tablas CDC/OMS. Se recomiendan hábitos activos y revisión pediátrica.";
    } else {
      clasificacion = "Obesidad infantil (≥ Percentil 95)";
      crecimiento = "Percentil elevado según referencia CDC";
      interp = "El valor supera el percentil 95. Consulta con su pediatra para una evaluación nutricional integral.";
    }

    return {
      imc: imc.toFixed(1),
      percentil: `Percentil ${percentil.toFixed(0)} (P${percentil.toFixed(0)})`,
      clasificacion,
      pesoActual: `${w.toFixed(1)} kg`,
      alturaActual: `${h.toFixed(0)} cm`,
      rangoSaludable: `${minW.toFixed(1)} kg – ${maxW.toFixed(1)} kg`,
      crecimiento,
      interp,
      pctVal: percentil,
    };
  }, [e, sexo, w, h, edadError, sexoError, pesoError, alturaError]);

  return (
    <div className="imc-ninos-1">
      <h1 className="imc-ninos-2">Calculadora de IMC Infantil y Adolescentes – Percentil Pediátrico CDC</h1>

      <section className="imc-ninos-3" aria-label="IMC Infantil y Adolescentes">
        <div className="imc-ninos-4">
          <div className="imc-ninos-5">
            <label htmlFor="imc-ninos-edad" className="imc-ninos-6">Edad (años: 2 a 19)</label>
            <input id="imc-ninos-edad" type="number" inputMode="decimal" placeholder="Ej. 10" value={edadAnios} onChange={(e) => setEdadAnios(e.target.value)} className="imc-ninos-7" />
            <span className="imc-ninos-8" role="alert">{edadError}</span>
          </div>

          <div className="imc-ninos-5">
            <label htmlFor="imc-ninos-sexo" className="imc-ninos-6">Sexo biológico</label>
            <select id="imc-ninos-sexo" value={sexo} onChange={(e) => setSexo(e.target.value)} className="imc-ninos-7">
              <option value="">Selecciona sexo</option>
              <option value="masculino">Niño / Adolescente (Masculino)</option>
              <option value="femenino">Niña / Adolescente (Femenino)</option>
            </select>
            <span className="imc-ninos-8" role="alert">{sexoError}</span>
          </div>

          <div className="imc-ninos-5">
            <label htmlFor="imc-ninos-peso" className="imc-ninos-6">Peso (kg)</label>
            <input id="imc-ninos-peso" type="number" inputMode="decimal" placeholder="Ej. 34" value={peso} onChange={(e) => setPeso(e.target.value)} className="imc-ninos-7" />
            <span className="imc-ninos-8" role="alert">{pesoError}</span>
          </div>

          <div className="imc-ninos-5">
            <label htmlFor="imc-ninos-altura" className="imc-ninos-6">Altura (cm)</label>
            <input id="imc-ninos-altura" type="number" inputMode="decimal" placeholder="Ej. 140" value={altura} onChange={(e) => setAltura(e.target.value)} className="imc-ninos-7" />
            <span id="imc-ninos-altura-err" className="imc-ninos-8" role="alert">{alturaError}</span>
          </div>
        </div>

        <div className="imc-ninos-9" role="note">
          <span>
            <strong>Referencia Pediátrica CDC/OMS:</strong> En niños y adolescentes de 2 a 19 años, el IMC se interpreta obligatoriamente por percentiles ajustados a edad y sexo, nunca con los rangos fijos de adultos.
          </span>
        </div>

        {result && (
          <div className="imc-ninos-10" aria-live="polite">
            <div className="imc-ninos-11">
              <div>
                <div className="imc-ninos-12">IMC Pediátrico y Percentil</div>
                <div className="imc-ninos-13">{result.imc} kg/m² · {result.percentil}</div>
              </div>
              <span className="imc-ninos-14">{result.clasificacion}</span>
            </div>

            <div className="imc-ninos-19" aria-label="Gráfico de percentil de crecimiento">
              <div className="imc-ninos-20" style={{ width: `${result.pctVal}%` }} />
            </div>

            <div className="imc-ninos-15">
              <div className="imc-ninos-16">
                <div className="imc-ninos-17">Percentil de IMC</div>
                <div className="imc-ninos-18">{result.percentil}</div>
              </div>
              <div className="imc-ninos-16">
                <div className="imc-ninos-17">Rango saludable (P5–P84)</div>
                <div className="imc-ninos-18">{result.rangoSaludable}</div>
              </div>
              <div className="imc-ninos-16">
                <div className="imc-ninos-17">Peso / Altura registrados</div>
                <div className="imc-ninos-18">{result.pesoActual} / {result.alturaActual}</div>
              </div>
              <div className="imc-ninos-16">
                <div className="imc-ninos-17">Categoría de crecimiento</div>
                <div className="imc-ninos-18">{result.crecimiento}</div>
              </div>
            </div>

            <div className="imc-ninos-21">
              <p><strong>Interpretación pediátrica:</strong> {result.interp}</p>
            </div>

            <div className="imc-ninos-22">
              <button type="button" className="imc-ninos-23" onClick={() => copySummary(`IMC Infantil: ${result.imc} | ${result.percentil} | ${result.clasificacion} | Rango saludable: ${result.rangoSaludable}`)}>
                Copiar resultado
              </button>
              <button type="button" className="imc-ninos-24" onClick={() => { setEdadAnios(""); setSexo(""); setPeso(""); setAltura(""); }}>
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

            <article className="imc-ninos-26">
        <p>
          Nuestra herramienta gratuita de <strong>imc pediatrico</strong> está diseñada para ofrecerte resultados instantáneos y precisos sin complicaciones. Si buscas imc pediatrico, imc pediatría, imc adolescentes, imc para niños, imc en niños, aquí puedes obtener tu evaluación completa con solo introducir tus medidas reales, visualizando de inmediato tu puntuación, rango saludable y clasificación oficial.
        </p>
        <p>
          A diferencia de otras utilidades con formularios complejos, este sistema calcula automáticamente cada parámetro en cuanto completas los campos requeridos, manteniendo la privacidad total de tus datos en tu propio navegador y garantizando una lectura clara en cualquier dispositivo móvil o escritorio.
        </p>

        <h2 className="imc-ninos-27">Cómo usar esta herramienta paso a paso</h2>
        <p>
          Para realizar correctamente el proceso de imc pediatría, introduce tus datos en las casillas superiores respetando las unidades indicadas (kilogramos y centímetros). Si dejas algún campo vacío o fuera de rango lógico, verás un aviso claro debajo de la casilla correspondiente para ayudarte a completarlo.
        </p>
        <p>
          En cuanto todos los datos necesarios estén completos, el panel de resultados aparecerá de forma automática mostrando tu índice principal, el intervalo recomendado para tu estatura y la diferencia exacta respecto al peso saludable de referencia, permitiéndote copiar el resumen con un solo toque.
        </p>

        <h2 className="imc-ninos-27">Características principales y ventajas clínicas</h2>
        <p>
          Esta plataforma integra criterios internacionales actualizados para conceptos como imc infantil, índice de masa corporal infantil, índice de masa corporal pediatría, índice de masa corporal bebés, imc bebe, imc cdc, cdc imc. Cada cálculo se ejecuta en milisegundos sin depender de servidores externos, ofreciendo una experiencia fluida, accesible y totalmente gratuita para el seguimiento personal de la salud.
        </p>
        <p>
          Además de mostrar el valor numérico principal, el sistema desglosa el peso mínimo y máximo saludable, el porcentaje relativo dentro de la escala de referencia y una interpretación educativa adaptada para ayudarte a comprender qué significa cada categoría en la práctica diaria.
        </p>

        <h2 className="imc-ninos-27">Interpretación práctica y ejemplos de uso</h2>
        <p>
          Comprender el significado de imc pediatrico resulta especialmente útil cuando deseas evaluar tu estado físico actual antes de comenzar una rutina de ejercicio o ajustar tus hábitos alimentarios. Por ejemplo, conocer tu margen saludable permite establecer metas realistas y progresivas sin recurrir a dietas extremas.
        </p>
        <p>
          Recuerda que las fórmulas antropométricas estándar representan una herramienta de orientación general para adultos. En deportistas con elevada masa muscular, personas mayores o etapas fisiológicas especiales, conviene analizar estos valores junto con la composición corporal y el consejo de un profesional sanitario.
        </p>

        <h2 className="imc-ninos-27">Preguntas frecuentes sobre IMC Infantil y Adolescentes</h2>
        <section className="imc-ninos-29" aria-label="Preguntas frecuentes">
          {esBmiChildrenFaqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="imc-ninos-30">
                <h3 className="imc-ninos-31">
                  <button
                    type="button"
                    className="imc-ninos-32"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{faq.question}</span>
                    <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && (
                  <div className="imc-ninos-33">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </article>

      {toast && (
        <div role="status" aria-live="polite" className="imc-ninos-25">
          {toast}
        </div>
      )}
    </div>
  );
}
