'use client';

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { esHorasExtrasFaqs } from "./faq";
import "./style.css";

export default function esHorasExtrasTool() {
  const [baseSalary, setBaseSalary] = useState("");
  const [monthlyHours, setMonthlyHours] = useState("");
  const [normalExtraHours, setNormalExtraHours] = useState("");
  const [holidayExtraHours, setHolidayExtraHours] = useState("");
  const [surchargePct, setSurchargePct] = useState("");

  const baseNum = Number(baseSalary);
  const hoursNum = Number(monthlyHours);
  const extraNum = Number(normalExtraHours);
  const holidayNum = holidayExtraHours === "" ? 0 : Number(holidayExtraHours);
  const pctNum = Number(surchargePct);

  const baseValid = baseSalary.trim() !== "" && !Number.isNaN(baseNum) && baseNum > 0;
  const hoursValid = monthlyHours.trim() !== "" && !Number.isNaN(hoursNum) && hoursNum > 0;
  const extraValid = normalExtraHours.trim() !== "" && !Number.isNaN(extraNum) && extraNum >= 0;
  const pctValid = surchargePct.trim() !== "" && !Number.isNaN(pctNum) && pctNum >= 0;
  const isComplete = baseValid && hoursValid && extraValid && pctValid;

  const baseHourly = isComplete ? baseNum / hoursNum : 0;
  const extraRate = baseHourly * (1 + pctNum / 100);
  const holidayRate = baseHourly * 2;
  const extraTotal = extraNum * extraRate + holidayNum * holidayRate;
  const grandTotal = baseNum + extraTotal;
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className="hora-extra-wrap" aria-label="Calculadora de Horas Extras">
      <h1 className="hora-extra-h1">A Cuanto Se Paga la Hora Extra – Calculadora de Horas Extras</h1>

      <div className="hora-extra-card">
        <div className="hora-extra-grid">
          <div className="hora-extra-field">
            <label htmlFor="hora-extra-base" className="hora-extra-label">Salario base mensual</label>
            <input id="hora-extra-base" type="number" min="0" step="any" className="hora-extra-input" value={baseSalary} onChange={(e) => setBaseSalary(e.target.value)} aria-invalid={!baseValid} />
            {!baseValid && <p className="hora-extra-error" role="alert">Por favor, complete su entrada.</p>}
          </div>
          <div className="hora-extra-field">
            <label htmlFor="hora-extra-mhours" className="hora-extra-label">Horas mensuales pactadas</label>
            <input id="hora-extra-mhours" type="number" min="1" step="any" className="hora-extra-input" value={monthlyHours} onChange={(e) => setMonthlyHours(e.target.value)} aria-invalid={!hoursValid} />
            {!hoursValid && <p className="hora-extra-error" role="alert">Por favor, complete su entrada.</p>}
          </div>
          <div className="hora-extra-field">
            <label htmlFor="hora-extra-ehours" className="hora-extra-label">Horas extras ordinarias</label>
            <input id="hora-extra-ehours" type="number" min="0" step="any" className="hora-extra-input" value={normalExtraHours} onChange={(e) => setNormalExtraHours(e.target.value)} aria-invalid={!extraValid} />
            {!extraValid && <p className="hora-extra-error" role="alert">Por favor, complete su entrada.</p>}
          </div>
          <div className="hora-extra-field">
            <label htmlFor="hora-extra-pct" className="hora-extra-label">Recargo hora extra (%)</label>
            <input id="hora-extra-pct" type="number" min="0" step="any" className="hora-extra-input" value={surchargePct} onChange={(e) => setSurchargePct(e.target.value)} aria-invalid={!pctValid} />
            {!pctValid && <p className="hora-extra-error" role="alert">Por favor, complete su entrada.</p>}
          </div>
          <div className="hora-extra-field">
            <label htmlFor="hora-extra-hol" className="hora-extra-label">Horas festivas/domingo (+100%)</label>
            <input id="hora-extra-hol" type="number" min="0" step="any" className="hora-extra-input" value={holidayExtraHours} onChange={(e) => setHolidayExtraHours(e.target.value)} />
          </div>
        </div>
        <div className="hora-extra-presets">
          <button type="button" className="hora-extra-preset-btn" aria-pressed={surchargePct === "25"} onClick={() => setSurchargePct("25")}>+25%</button>
          <button type="button" className="hora-extra-preset-btn" aria-pressed={surchargePct === "50"} onClick={() => setSurchargePct("50")}>+50%</button>
          <button type="button" className="hora-extra-preset-btn" aria-pressed={surchargePct === "75"} onClick={() => setSurchargePct("75")}>+75%</button>
        </div>
                {isComplete && (
          <div className="hora-extra-results" aria-live="polite">
            <div className="hora-extra-results-grid">
              <div className="hora-extra-metric"><span className="hora-extra-metric-label">Tarifa hora extra</span><span className="hora-extra-metric-value">{extraRate.toFixed(2)} €</span></div>
              <div className="hora-extra-metric"><span className="hora-extra-metric-label">Total horas extras</span><span className="hora-extra-metric-value">{extraTotal.toFixed(2)} €</span></div>
              <div className="hora-extra-metric"><span className="hora-extra-metric-label">Total a cobrar</span><span className="hora-extra-metric-value">{grandTotal.toFixed(2)} €</span></div>
            </div>
          </div>
        )}
      </div>

      <div className="hora-extra-lead-copy">
        <p>Esta herramienta de a como se paga la hora extra, a cuanto esta la hora extra, a cuanto se paga la hora extra, a cuanto se paga las horas extras, como se debe pagar las horas extras ofrece cálculos instantáneos sin botones ni recargas, ideal para consultas rápidas.</p>
        <p>Incluye referencias sobre a como se paga la hora extra, a cuanto esta la hora extra, a cuanto se paga la hora extra, a cuanto se paga las horas extras, como se debe pagar las horas extras, como se paga hora extra, cuanto esta la hora extra, cuanto se paga la hora extra, cuanto se paga las horas extras, cuanto se paga por hora extra, cuanto vale la hora extra, cuanto vale mi hora extra, en cuanto esta la hora extra, en cuanto se paga la hora extra, hora extra cuanto se paga, la hora extra como se paga, pago de hora extra, pago horas extraordinarias para comparar jornadas, recargos y liquidaciones con claridad.</p>
      </div>

      

      <article className="hora-extra-article">
        <h2>Cómo usar Calculadora de Horas Extras</h2>
        <p>Completa los campos requeridos para ver el resultado automático al instante. Cada entrada valida su formato de forma independiente.</p>
        <p>Cubre términos clave como a como se paga la hora extra, a cuanto esta la hora extra, a cuanto se paga la hora extra, a cuanto se paga las horas extras, como se debe pagar las horas extras sin depender de APIs externas ni servidores lentos.</p>

        <h2>Características principales y precisión</h2>
        <p>Diseñada para carga ultrarrápida, accesibilidad completa y compatibilidad con exportación estática en Next.js.</p>
        <p>Integra conceptos de a como se paga la hora extra, a cuanto esta la hora extra, a cuanto se paga la hora extra, a cuanto se paga las horas extras, como se debe pagar las horas extras, como se paga hora extra, cuanto esta la hora extra, cuanto se paga la hora extra, cuanto se paga las horas extras, cuanto se paga por hora extra, cuanto vale la hora extra, cuanto vale mi hora extra, en cuanto esta la hora extra, en cuanto se paga la hora extra, hora extra cuanto se paga, la hora extra como se paga, pago de hora extra, pago horas extraordinarias en un flujo transparente y verificable.</p>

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
        <a href="/es/calculo-hora-extra-nocturna">Cálculo Hora Extra Nocturna</a>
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

      <div className="hora-extra-faq">
        {esHorasExtrasFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={item.question} className="hora-extra-faq-item">
              <h3 className="hora-extra-faq-h3">
                <button
                  type="button"
                  className="hora-extra-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="hora-extra-faq-answer">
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
