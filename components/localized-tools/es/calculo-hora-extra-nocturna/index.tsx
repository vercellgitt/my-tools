'use client';

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { esHoraExtraNocturnaFaqs } from "./faq";
import "./style.css";

export default function esHoraExtraNocturnaTool() {
  const [baseRate, setBaseRate] = useState("");
  const [nightHours, setNightHours] = useState("");
  const [nightPct, setNightPct] = useState("");

  const rateNum = Number(baseRate);
  const hoursNum = Number(nightHours);
  const pctNum = Number(nightPct);

  const rateValid = baseRate.trim() !== "" && !Number.isNaN(rateNum) && rateNum > 0;
  const hoursValid = nightHours.trim() !== "" && !Number.isNaN(hoursNum) && hoursNum > 0;
  const pctValid = nightPct.trim() !== "" && !Number.isNaN(pctNum) && pctNum >= 0;
  const isComplete = rateValid && hoursValid && pctValid;

  const nightRate = isComplete ? rateNum * (1 + pctNum / 100) : 0;
  const nightTotal = isComplete ? nightRate * hoursNum : 0;
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className="hora-nocturna-wrap" aria-label="Cálculo Hora Extra Nocturna">
      <h1 className="hora-nocturna-h1">Calculo Hora Extra Nocturna – Recargo y Plus de Nocturnidad</h1>

      <div className="hora-nocturna-card">
        <div className="hora-nocturna-grid">
          <div className="hora-nocturna-field">
            <label htmlFor="hora-nocturna-rate" className="hora-nocturna-label">Tarifa horaria ordinaria</label>
            <input id="hora-nocturna-rate" type="number" min="0" step="any" className="hora-nocturna-input" value={baseRate} onChange={(e) => setBaseRate(e.target.value)} aria-invalid={!rateValid} />
            {!rateValid && <p className="hora-nocturna-error" role="alert">Por favor, complete su entrada.</p>}
          </div>
          <div className="hora-nocturna-field">
            <label htmlFor="hora-nocturna-nhours" className="hora-nocturna-label">Horas extras nocturnas</label>
            <input id="hora-nocturna-nhours" type="number" min="0" step="any" className="hora-nocturna-input" value={nightHours} onChange={(e) => setNightHours(e.target.value)} aria-invalid={!hoursValid} />
            {!hoursValid && <p className="hora-nocturna-error" role="alert">Por favor, complete su entrada.</p>}
          </div>
          <div className="hora-nocturna-field">
            <label htmlFor="hora-nocturna-npct" className="hora-nocturna-label">Recargo nocturno (%)</label>
            <input id="hora-nocturna-npct" type="number" min="0" step="any" className="hora-nocturna-input" value={nightPct} onChange={(e) => setNightPct(e.target.value)} aria-invalid={!pctValid} />
            {!pctValid && <p className="hora-nocturna-error" role="alert">Por favor, complete su entrada.</p>}
          </div>
        </div>
        <div className="hora-nocturna-presets">
          <button type="button" className="hora-nocturna-preset-btn" aria-pressed={nightPct === "25"} onClick={() => setNightPct("25")}>25%</button>
          <button type="button" className="hora-nocturna-preset-btn" aria-pressed={nightPct === "35"} onClick={() => setNightPct("35")}>35%</button>
          <button type="button" className="hora-nocturna-preset-btn" aria-pressed={nightPct === "75"} onClick={() => setNightPct("75")}>75%</button>
        </div>
                {isComplete && (
          <div className="hora-nocturna-results" aria-live="polite">
            <div className="hora-nocturna-results-grid">
              <div className="hora-nocturna-metric"><span className="hora-nocturna-metric-label">Hora base</span><span className="hora-nocturna-metric-value">{rateNum.toFixed(2)} €</span></div>
              <div className="hora-nocturna-metric"><span className="hora-nocturna-metric-label">Hora extra nocturna</span><span className="hora-nocturna-metric-value">{nightRate.toFixed(2)} €</span></div>
              <div className="hora-nocturna-metric"><span className="hora-nocturna-metric-label">Total nocturno</span><span className="hora-nocturna-metric-value">{nightTotal.toFixed(2)} €</span></div>
            </div>
          </div>
        )}
      </div>

      <div className="hora-nocturna-lead-copy">
        <p>Esta herramienta de calculo hora extra nocturna, recargo hora extra nocturna, plus de nocturnidad calculadora, valor hora nocturna, horas extras nocturnas pago ofrece cálculos instantáneos sin botones ni recargas, ideal para consultas rápidas.</p>
        <p>Incluye referencias sobre calculo hora extra nocturna, recargo hora extra nocturna, plus de nocturnidad calculadora, valor hora nocturna, horas extras nocturnas pago, calcular nocturnidad laboral para comparar jornadas, recargos y liquidaciones con claridad.</p>
      </div>

      

      <article className="hora-nocturna-article">
        <h2>Cómo usar Cálculo Hora Extra Nocturna</h2>
        <p>Completa los campos requeridos para ver el resultado automático al instante. Cada entrada valida su formato de forma independiente.</p>
        <p>Cubre términos clave como calculo hora extra nocturna, recargo hora extra nocturna, plus de nocturnidad calculadora, valor hora nocturna, horas extras nocturnas pago sin depender de APIs externas ni servidores lentos.</p>

        <h2>Características principales y precisión</h2>
        <p>Diseñada para carga ultrarrápida, accesibilidad completa y compatibilidad con exportación estática en Next.js.</p>
        <p>Integra conceptos de calculo hora extra nocturna, recargo hora extra nocturna, plus de nocturnidad calculadora, valor hora nocturna, horas extras nocturnas pago, calcular nocturnidad laboral en un flujo transparente y verificable.</p>

        <h2>Ejemplos prácticos en España y Latinoamérica</h2>
        <p>Compara turnos ordinarios, recargos especiales y estimaciones de cierre laboral antes de firmar cualquier documento.</p>
        <p>Ajusta parámetros según tu convenio colectivo o contrato vigente.</p>

        <h2>Buenas prácticas de revisión laboral</h2>
        <p>Contrasta siempre las cifras estimadas con tu nómina oficial o asesoría laboral para confirmar retenciones finales.</p>
        <p>Guarda el desglose de horas y fechas para auditorías o aclaraciones de liquidación.</p>
      </article>

      <div className="maintenance-1">
        <p>
          Estas calculadoras y herramientas también pueden ser útiles:
        </p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/es/calculadora-de-salario-por-hora">Calculadora de Salario por Hora</a>
        <a href="/es/a-cuanto-se-paga-la-hora-extra">Calculadora de Horas Extras</a>
        <a href="/es/horas-trabajadas-calculadora">Calculadora de Horas Trabajadas y Horarios</a>
        <a href="/es/calcular-finiquito-baja-voluntaria">Calcular Finiquito Baja Voluntaria</a>
        <a href="/es/calculadora-de-edad">Calculadora de Edad</a>
        <a href="/es/calculadora-indice-masa-corporal">Calculadora de Índice de Masa Corporal (IMC)</a>
        <a href="/es/calculadora-imc-mujer">Calculadora de IMC para Mujeres</a>
        <a href="/es/calculadora-imc-hombre">Calculadora de IMC para Hombres</a>
        <a href="/es/indice-masa-corporal-infantil">Índice de Masa Corporal Infantil</a>
        <a href="/es/indice-masa-corporal-adulto-mayor">Índice de Masa Corporal para Adultos Mayores</a>
        <a href="/es/calculadora-peso-ideal">Calculadora de Peso Ideal</a>
        <a href="/es/tabla-indice-masa-corporal">Tabla de Índice de Masa Corporal (IMC)</a>
        <a href="/es/calculadora-porcentaje-grasa-corporal">Calculadora de Porcentaje de Grasa Corporal</a>
        <a href="/es/calculadora-masa-muscular">Calculadora de Masa Muscular</a>
        <a href="/es/calculadora-deficit-calorico">Calculadora de Déficit Calórico</a>
      `)
          }}
        />
      </div>

      <div className="hora-nocturna-faq">
        {esHoraExtraNocturnaFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={item.question} className="hora-nocturna-faq-item">
              <h3 className="hora-nocturna-faq-h3">
                <button
                  type="button"
                  className="hora-nocturna-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="hora-nocturna-faq-answer">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
