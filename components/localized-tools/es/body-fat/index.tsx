"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { esBodyFatFaqs } from "./faq";
import "./style.css";

export default function esBodyFatTool() {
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
  const [cintura, setCintura] = useState<string>("");
  const [cuello, setCuello] = useState<string>("");
  const [cadera, setCadera] = useState<string>("");

  const e = parseFloat(edad);
  const w = parseFloat(peso);
  const h = parseFloat(altura);
  const waist = parseFloat(cintura);
  const neck = parseFloat(cuello);
  const hip = parseFloat(cadera);

  const sexoError = !sexo ? "Por favor, selecciona tu sexo" : "";
  const edadError = !edad ? "Por favor, completa tu edad" : (e < 18 || e > 110 ? "Introduce una edad válida (18–110)" : "");
  const pesoError = !peso ? "Por favor, completa tu peso en kg" : (w < 25 || w > 350 ? "Introduce un peso válido" : "");
  const alturaError = !altura ? "Por favor, completa tu altura en cm" : (h < 100 || h > 250 ? "Introduce una altura válida" : "");
  const cinturaError = !cintura ? "Por favor, completa tu cintura en cm" : (waist < 40 || waist > 220 ? "Introduce una medida válida" : "");
  const cuelloError = !cuello ? "Por favor, completa tu cuello en cm" : (neck < 20 || neck > 80 ? "Introduce una medida válida" : "");
  const caderaError = sexo === "mujer"
    ? (!cadera ? "Por favor, completa tu cadera en cm" : (hip < 50 || hip > 220 ? "Introduce una medida válida" : ""))
    : "";

  const result = useMemo(() => {
    if (sexoError || edadError || pesoError || alturaError || cinturaError || cuelloError || caderaError) return null;
    let bf = 0;
    if (sexo === "hombre") {
      if (waist <= neck) return null;
      bf = 495 / (1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(h)) - 450;
    } else {
      if (waist + hip <= neck) return null;
      bf = 495 / (1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.22100 * Math.log10(h)) - 450;
    }
    bf = Math.max(2, Math.min(65, bf));
    const masaGrasa = (w * bf) / 100;
    const masaMagra = w - masaGrasa;
    const hm = h / 100;
    const imc = w / (hm * hm);

    let cat = "";
    let rango = sexo === "hombre" ? "14% – 20% (Fitness / Saludable)" : "21% – 27% (Fitness / Saludable)";
    if (sexo === "hombre") {
      if (bf < 6) cat = "Grasa esencial";
      else if (bf < 14) cat = "Atlético";
      else if (bf < 18) cat = "Fitness";
      else if (bf < 25) cat = "Promedio saludable";
      else cat = "Exceso de grasa corporal";
    } else {
      if (bf < 14) cat = "Grasa esencial";
      else if (bf < 21) cat = "Atlética";
      else if (bf < 25) cat = "Fitness";
      else if (bf < 32) cat = "Promedio saludable";
      else cat = "Exceso de grasa corporal";
    }

    return {
      bf: `${bf.toFixed(1)}%`,
      masaGrasa: `${masaGrasa.toFixed(1)} kg`,
      masaMagra: `${masaMagra.toFixed(1)} kg`,
      cat,
      rango,
      imc: `${imc.toFixed(1)} kg/m²`,
      interp: `Tu porcentaje de grasa corporal estimado es del ${bf.toFixed(1)}% (${cat}), lo que equivale a ${masaGrasa.toFixed(1)} kg de tejido adiposo y ${masaMagra.toFixed(1)} kg de masa libre de grasa.`,
      pct: Math.min(100, Math.max(5, (bf / 45) * 100)),
    };
  }, [sexo, e, w, h, waist, neck, hip, sexoError, edadError, pesoError, alturaError, cinturaError, cuelloError, caderaError]);

  return (
    <div className="grasa-corp-1">
      <h1 className="grasa-corp-2">Calculadora de Porcentaje de Grasa Corporal – Índice y Masa Grasa Estimada</h1>

      <section className="grasa-corp-3" aria-label="Calculadora de Grasa Corporal">
        <div className="grasa-corp-4">
          <div className="grasa-corp-5">
            <label htmlFor="grasa-corp-sexo" className="grasa-corp-6">Sexo</label>
            <select id="grasa-corp-sexo" value={sexo} onChange={(e) => setSexo(e.target.value)} className="grasa-corp-7">
              <option value="">Selecciona sexo</option>
              <option value="mujer">Mujer</option>
              <option value="hombre">Hombre</option>
            </select>
            <span className="grasa-corp-8" role="alert">{sexoError}</span>
          </div>

          <div className="grasa-corp-5">
            <label htmlFor="grasa-corp-edad" className="grasa-corp-6">Edad (años)</label>
            <input id="grasa-corp-edad" type="number" placeholder="Ej. 30" value={edad} onChange={(e) => setEdad(e.target.value)} className="grasa-corp-7" />
            <span className="grasa-corp-8" role="alert">{edadError}</span>
          </div>

          <div className="grasa-corp-5">
            <label htmlFor="grasa-corp-peso" className="grasa-corp-6">Peso (kg)</label>
            <input id="grasa-corp-peso" type="number" placeholder="Ej. 70" value={peso} onChange={(e) => setPeso(e.target.value)} className="grasa-corp-7" />
            <span className="grasa-corp-8" role="alert">{pesoError}</span>
          </div>

          <div className="grasa-corp-5">
            <label htmlFor="grasa-corp-altura" className="grasa-corp-6">Altura (cm)</label>
            <input id="grasa-corp-altura" type="number" placeholder="Ej. 172" value={altura} onChange={(e) => setAltura(e.target.value)} className="grasa-corp-7" />
            <span className="grasa-corp-8" role="alert">{alturaError}</span>
          </div>

          <div className="grasa-corp-5">
            <label htmlFor="grasa-corp-cintura" className="grasa-corp-6">Cintura (cm)</label>
            <input id="grasa-corp-cintura" type="number" placeholder="Ej. 80" value={cintura} onChange={(e) => setCintura(e.target.value)} className="grasa-corp-7" />
            <span className="grasa-corp-8" role="alert">{cinturaError}</span>
          </div>

          <div className="grasa-corp-5">
            <label htmlFor="grasa-corp-cuello" className="grasa-corp-6">Cuello (cm)</label>
            <input id="grasa-corp-cuello" type="number" placeholder="Ej. 37" value={cuello} onChange={(e) => setCuello(e.target.value)} className="grasa-corp-7" />
            <span className="grasa-corp-8" role="alert">{cuelloError}</span>
          </div>

          {sexo === "mujer" && (
            <div className="grasa-corp-5">
              <label htmlFor="grasa-corp-cadera" className="grasa-corp-6">Cadera (cm)</label>
              <input id="grasa-corp-cadera" type="number" placeholder="Ej. 96" value={cadera} onChange={(e) => setCadera(e.target.value)} className="grasa-corp-7" />
              <span className="grasa-corp-8" role="alert">{caderaError}</span>
            </div>
          )}
        </div>

        <div className="grasa-corp-9" role="note">
          <span>
            <strong>Nota de estimación:</strong> Los valores de porcentaje de grasa corporal y masa magra son estimaciones basadas en circunferencias antropométricas (método U.S. Navy) para adultos.
          </span>
        </div>

        {result && (
          <div className="grasa-corp-10" aria-live="polite">
            <div className="grasa-corp-11">
              <div>
                <div className="grasa-corp-12">Porcentaje de Grasa Estimado</div>
                <div className="grasa-corp-13">{result.bf}</div>
              </div>
              <span className="grasa-corp-14">{result.cat}</span>
            </div>

            <div className="grasa-corp-19" aria-hidden="true">
              <div className="grasa-corp-20" style={{ width: `${result.pct}%` }} />
            </div>

            <div className="grasa-corp-15">
              <div className="grasa-corp-16">
                <div className="grasa-corp-17">Masa grasa estimada</div>
                <div className="grasa-corp-18">{result.masaGrasa}</div>
              </div>
              <div className="grasa-corp-16">
                <div className="grasa-corp-17">Masa libre de grasa</div>
                <div className="grasa-corp-18">{result.masaMagra}</div>
              </div>
              <div className="grasa-corp-16">
                <div className="grasa-corp-17">Rango recomendado</div>
                <div className="grasa-corp-18">{result.rango}</div>
              </div>
              <div className="grasa-corp-16">
                <div className="grasa-corp-17">IMC de referencia</div>
                <div className="grasa-corp-18">{result.imc}</div>
              </div>
            </div>

            <div className="grasa-corp-21">
              <p><strong>Interpretación:</strong> {result.interp}</p>
            </div>

            <div className="grasa-corp-22">
              <button type="button" className="grasa-corp-23" onClick={() => copySummary(`Grasa corporal estimada: ${result.bf} (${result.cat}) | Masa grasa: ${result.masaGrasa} | Masa magra: ${result.masaMagra}`)}>
                Copiar resultado
              </button>
              <button type="button" className="grasa-corp-24" onClick={() => { setSexo(""); setEdad(""); setPeso(""); setAltura(""); setCintura(""); setCuello(""); setCadera(""); }}>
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
        <a href="/es/calculadora-masa-muscular">Calculadora de Masa Muscular</a>
        <a href="/es/calculadora-deficit-calorico">Calculadora de Déficit Calórico</a>
      `),
          }}
        />
      </div>

            <article className="grasa-corp-26">
        <p>
          Nuestra herramienta gratuita de <strong>calculadora de grasa corporal</strong> está diseñada para ofrecerte resultados instantáneos y precisos sin complicaciones. Si buscas calculadora de grasa corporal, calcular grasa corporal, indice de grasa corporal, calculador de porcentaje de grasa corporal, calculadora de índice de grasa corporal, aquí puedes obtener tu evaluación completa con solo introducir tus medidas reales, visualizando de inmediato tu puntuación, rango saludable y clasificación oficial.
        </p>
        <p>
          A diferencia de otras utilidades con formularios complejos, este sistema calcula automáticamente cada parámetro en cuanto completas los campos requeridos, manteniendo la privacidad total de tus datos en tu propio navegador y garantizando una lectura clara en cualquier dispositivo móvil o escritorio.
        </p>

        <h2 className="grasa-corp-27">Cómo usar esta herramienta paso a paso</h2>
        <p>
          Para realizar correctamente el proceso de calcular grasa corporal, introduce tus datos en las casillas superiores respetando las unidades indicadas (kilogramos y centímetros). Si dejas algún campo vacío o fuera de rango lógico, verás un aviso claro debajo de la casilla correspondiente para ayudarte a completarlo.
        </p>
        <p>
          En cuanto todos los datos necesarios estén completos, el panel de resultados aparecerá de forma automática mostrando tu índice principal, el intervalo recomendado para tu estatura y la diferencia exacta respecto al peso saludable de referencia, permitiéndote copiar el resumen con un solo toque.
        </p>

        <h2 className="grasa-corp-27">Características principales y ventajas clínicas</h2>
        <p>
          Esta plataforma integra criterios internacionales actualizados para conceptos como porcentaje de grasas, indicador de grasa corporal, calcular indice de grasa corporal. Cada cálculo se ejecuta en milisegundos sin depender de servidores externos, ofreciendo una experiencia fluida, accesible y totalmente gratuita para el seguimiento personal de la salud.
        </p>
        <p>
          Además de mostrar el valor numérico principal, el sistema desglosa el peso mínimo y máximo saludable, el porcentaje relativo dentro de la escala de referencia y una interpretación educativa adaptada para ayudarte a comprender qué significa cada categoría en la práctica diaria.
        </p>

        <h2 className="grasa-corp-27">Interpretación práctica y ejemplos de uso</h2>
        <p>
          Comprender el significado de calculadora de grasa corporal resulta especialmente útil cuando deseas evaluar tu estado físico actual antes de comenzar una rutina de ejercicio o ajustar tus hábitos alimentarios. Por ejemplo, conocer tu margen saludable permite establecer metas realistas y progresivas sin recurrir a dietas extremas.
        </p>
        <p>
          Recuerda que las fórmulas antropométricas estándar representan una herramienta de orientación general para adultos. En deportistas con elevada masa muscular, personas mayores o etapas fisiológicas especiales, conviene analizar estos valores junto con la composición corporal y el consejo de un profesional sanitario.
        </p>

        <h2 className="grasa-corp-27">Preguntas frecuentes sobre Calculadora de Grasa Corporal</h2>
        <section className="grasa-corp-29" aria-label="Preguntas frecuentes">
          {esBodyFatFaqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="grasa-corp-30">
                <h3 className="grasa-corp-31">
                  <button
                    type="button"
                    className="grasa-corp-32"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{faq.question}</span>
                    <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && (
                  <div className="grasa-corp-33">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </article>

      {toast && (
        <div role="status" aria-live="polite" className="grasa-corp-25">
          {toast}
        </div>
      )}
    </div>
  );
}
