'use client';

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { esHorasTrabajadasFaqs } from "./faq";
import "./style.css";

export default function esHorasTrabajadasTool() {
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [breakMinutes, setBreakMinutes] = useState("");
  const [daysCount, setDaysCount] = useState("");

  const startValid = startTime.trim() !== "";
  const endValid = endTime.trim() !== "";
  const breakNum = Number(breakMinutes);
  const daysNum = Number(daysCount);
  const breakValid = breakMinutes.trim() !== "" && !Number.isNaN(breakNum) && breakNum >= 0;
  const daysValid = daysCount.trim() !== "" && !Number.isNaN(daysNum) && daysNum > 0;
  const isComplete = startValid && endValid && breakValid && daysValid;

  const dailyNetHours = useMemo(() => {
    if (!isComplete) return 0;
    const [sh, sm] = startTime.split(":").map(Number);
    const [eh, em] = endTime.split(":").map(Number);
    let diff = (eh * 60 + em) - (sh * 60 + sm);
    if (diff < 0) diff += 24 * 60;
    return Math.max(0, (diff - breakNum) / 60);
  }, [isComplete, startTime, endTime, breakNum]);

  const totalHours = dailyNetHours * daysNum;
  const extraHours = Math.max(0, totalHours - daysNum * 8);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className="horas-trabajo-wrap" aria-label="Calculadora de Horas Trabajadas y Horarios">
      <h1 className="horas-trabajo-h1">Horas Trabajadas Calculadora – Control de Horarios y Turnos</h1>

      <div className="horas-trabajo-card">
        <div className="horas-trabajo-grid">
          <div className="horas-trabajo-field">
            <label htmlFor="horas-trabajo-start" className="horas-trabajo-label">Hora de entrada</label>
            <input id="horas-trabajo-start" type="time" className="horas-trabajo-input" value={startTime} onChange={(e) => setStartTime(e.target.value)} aria-invalid={!startValid} />
            {!startValid && <p className="horas-trabajo-error" role="alert">Por favor, complete su entrada.</p>}
          </div>
          <div className="horas-trabajo-field">
            <label htmlFor="horas-trabajo-end" className="horas-trabajo-label">Hora de salida</label>
            <input id="horas-trabajo-end" type="time" className="horas-trabajo-input" value={endTime} onChange={(e) => setEndTime(e.target.value)} aria-invalid={!endValid} />
            {!endValid && <p className="horas-trabajo-error" role="alert">Por favor, complete su entrada.</p>}
          </div>
          <div className="horas-trabajo-field">
            <label htmlFor="horas-trabajo-break" className="horas-trabajo-label">Descanso (minutos)</label>
            <input id="horas-trabajo-break" type="number" min="0" step="1" className="horas-trabajo-input" value={breakMinutes} onChange={(e) => setBreakMinutes(e.target.value)} aria-invalid={!breakValid} />
            {!breakValid && <p className="horas-trabajo-error" role="alert">Por favor, complete su entrada.</p>}
          </div>
          <div className="horas-trabajo-field">
            <label htmlFor="horas-trabajo-days" className="horas-trabajo-label">Días trabajados</label>
            <input id="horas-trabajo-days" type="number" min="1" step="1" className="horas-trabajo-input" value={daysCount} onChange={(e) => setDaysCount(e.target.value)} aria-invalid={!daysValid} />
            {!daysValid && <p className="horas-trabajo-error" role="alert">Por favor, complete su entrada.</p>}
          </div>
        </div>
                {isComplete && (
          <div className="horas-trabajo-results" aria-live="polite">
            <div className="horas-trabajo-results-grid">
              <div className="horas-trabajo-metric"><span className="horas-trabajo-metric-label">Horas netas / día</span><span className="horas-trabajo-metric-value">{dailyNetHours.toFixed(2)} h</span></div>
              <div className="horas-trabajo-metric"><span className="horas-trabajo-metric-label">Total horas</span><span className="horas-trabajo-metric-value">{totalHours.toFixed(2)} h</span></div>
              <div className="horas-trabajo-metric"><span className="horas-trabajo-metric-label">Exceso (&gt;8h/día)</span><span className="horas-trabajo-metric-value">{extraHours.toFixed(2)} h</span></div>
            </div>
          </div>
        )}
      </div>

      <div className="horas-trabajo-lead-copy">
        <p>Esta herramienta de calcular horarios de trabajo, calcular hora laboral, calcular hora trabajo, horas trabajadas calculadora ofrece cálculos instantáneos sin botones ni recargas, ideal para consultas rápidas.</p>
        <p>Incluye referencias sobre calcular horarios de trabajo, calcular hora laboral, calcular hora trabajo, horas trabajadas calculadora para comparar jornadas, recargos y liquidaciones con claridad.</p>
      </div>

      

      <article className="horas-trabajo-article">
        <h2>Cómo usar Calculadora de Horas Trabajadas y Horarios</h2>
        <p>Completa los campos requeridos para ver el resultado automático al instante. Cada entrada valida su formato de forma independiente.</p>
        <p>Cubre términos clave como calcular horarios de trabajo, calcular hora laboral, calcular hora trabajo, horas trabajadas calculadora sin depender de APIs externas ni servidores lentos.</p>

        <h2>Características principales y precisión</h2>
        <p>Diseñada para carga ultrarrápida, accesibilidad completa y compatibilidad con exportación estática en Next.js.</p>
        <p>Integra conceptos de calcular horarios de trabajo, calcular hora laboral, calcular hora trabajo, horas trabajadas calculadora en un flujo transparente y verificable.</p>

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
        <a href="/es/calculo-hora-extra-nocturna">Cálculo Hora Extra Nocturna</a>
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

      <div className="horas-trabajo-faq">
        {esHorasTrabajadasFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={item.question} className="horas-trabajo-faq-item">
              <h3 className="horas-trabajo-faq-h3">
                <button
                  type="button"
                  className="horas-trabajo-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="horas-trabajo-faq-answer">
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
