'use client';

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { esFiniquitoBajaFaqs } from "./faq";
import "./style.css";

export default function esFiniquitoBajaTool() {
  const [monthlySalary, setMonthlySalary] = useState("");
  const [pendingDays, setPendingDays] = useState("");
  const [unusedVacationDays, setUnusedVacationDays] = useState("");
  const [proratedBonus, setProratedBonus] = useState("");
  const [missingNoticeDays, setMissingNoticeDays] = useState("");

  const salNum = Number(monthlySalary);
  const pendNum = Number(pendingDays);
  const vacNum = Number(unusedVacationDays);
  const bonusNum = proratedBonus === "" ? 0 : Number(proratedBonus);
  const noticeNum = missingNoticeDays === "" ? 0 : Number(missingNoticeDays);

  const salValid = monthlySalary.trim() !== "" && !Number.isNaN(salNum) && salNum > 0;
  const pendValid = pendingDays.trim() !== "" && !Number.isNaN(pendNum) && pendNum >= 0;
  const vacValid = unusedVacationDays.trim() !== "" && !Number.isNaN(vacNum) && vacNum >= 0;
  const isComplete = salValid && pendValid && vacValid;

  const dailySalary = isComplete ? salNum / 30 : 0;
  const pendingPay = dailySalary * pendNum;
  const vacationPay = dailySalary * vacNum;
  const noticeDeduction = dailySalary * Math.max(0, noticeNum);
  const netFiniquito = pendingPay + vacationPay + bonusNum - noticeDeduction;
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className="finiquito-baja-wrap" aria-label="Calcular Finiquito Baja Voluntaria">
      <h1 className="finiquito-baja-h1">Calcular Finiquito Baja Voluntaria – Liquidación Laboral</h1>

      <div className="finiquito-baja-card">
        <div className="finiquito-baja-grid">
          <div className="finiquito-baja-field">
            <label htmlFor="finiquito-baja-sal" className="finiquito-baja-label">Salario mensual bruto</label>
            <input id="finiquito-baja-sal" type="number" min="0" step="any" className="finiquito-baja-input" value={monthlySalary} onChange={(e) => setMonthlySalary(e.target.value)} aria-invalid={!salValid} />
            {!salValid && <p className="finiquito-baja-error" role="alert">Por favor, complete su entrada.</p>}
          </div>
          <div className="finiquito-baja-field">
            <label htmlFor="finiquito-baja-pend" className="finiquito-baja-label">Días de salario pendientes</label>
            <input id="finiquito-baja-pend" type="number" min="0" step="any" className="finiquito-baja-input" value={pendingDays} onChange={(e) => setPendingDays(e.target.value)} aria-invalid={!pendValid} />
            {!pendValid && <p className="finiquito-baja-error" role="alert">Por favor, complete su entrada.</p>}
          </div>
          <div className="finiquito-baja-field">
            <label htmlFor="finiquito-baja-vac" className="finiquito-baja-label">Vacaciones no disfrutadas (días)</label>
            <input id="finiquito-baja-vac" type="number" min="0" step="any" className="finiquito-baja-input" value={unusedVacationDays} onChange={(e) => setUnusedVacationDays(e.target.value)} aria-invalid={!vacValid} />
            {!vacValid && <p className="finiquito-baja-error" role="alert">Por favor, complete su entrada.</p>}
          </div>
          <div className="finiquito-baja-field">
            <label htmlFor="finiquito-baja-bonus" className="finiquito-baja-label">Pagas extras prorrateadas (€)</label>
            <input id="finiquito-baja-bonus" type="number" min="0" step="any" className="finiquito-baja-input" value={proratedBonus} onChange={(e) => setProratedBonus(e.target.value)} />
          </div>
          <div className="finiquito-baja-field">
            <label htmlFor="finiquito-baja-notice" className="finiquito-baja-label">Días de preaviso omitidos</label>
            <input id="finiquito-baja-notice" type="number" min="0" step="any" className="finiquito-baja-input" value={missingNoticeDays} onChange={(e) => setMissingNoticeDays(e.target.value)} />
          </div>
        </div>
                {isComplete && (
          <div className="finiquito-baja-results" aria-live="polite">
            <div className="finiquito-baja-results-grid">
              <div className="finiquito-baja-metric"><span className="finiquito-baja-metric-label">Salario pendiente</span><span className="finiquito-baja-metric-value">{pendingPay.toFixed(2)} €</span></div>
              <div className="finiquito-baja-metric"><span className="finiquito-baja-metric-label">Vacaciones</span><span className="finiquito-baja-metric-value">{vacationPay.toFixed(2)} €</span></div>
              <div className="finiquito-baja-metric"><span className="finiquito-baja-metric-label">Descuento preaviso</span><span className="finiquito-baja-metric-value">-{noticeDeduction.toFixed(2)} €</span></div>
              <div className="finiquito-baja-metric"><span className="finiquito-baja-metric-label">Finiquito neto est.</span><span className="finiquito-baja-metric-value">{netFiniquito.toFixed(2)} €</span></div>
            </div>
          </div>
        )}
      </div>

      <div className="finiquito-baja-lead-copy">
        <p>Esta herramienta de calcular finiquito baja voluntaria, finiquito por renuncia voluntaria, vacaciones no disfrutadas finiquito, pagas extras prorrateadas finiquito, descuento preaviso finiquito ofrece cálculos instantáneos sin botones ni recargas, ideal para consultas rápidas.</p>
        <p>Incluye referencias sobre calcular finiquito baja voluntaria, finiquito por renuncia voluntaria, vacaciones no disfrutadas finiquito, pagas extras prorrateadas finiquito, descuento preaviso finiquito, liquidacion baja voluntaria para comparar jornadas, recargos y liquidaciones con claridad.</p>
      </div>

      

      <article className="finiquito-baja-article">
        <h2>Cómo usar Calcular Finiquito Baja Voluntaria</h2>
        <p>Completa los campos requeridos para ver el resultado automático al instante. Cada entrada valida su formato de forma independiente.</p>
        <p>Cubre términos clave como calcular finiquito baja voluntaria, finiquito por renuncia voluntaria, vacaciones no disfrutadas finiquito, pagas extras prorrateadas finiquito, descuento preaviso finiquito sin depender de APIs externas ni servidores lentos.</p>

        <h2>Características principales y precisión</h2>
        <p>Diseñada para carga ultrarrápida, accesibilidad completa y compatibilidad con exportación estática en Next.js.</p>
        <p>Integra conceptos de calcular finiquito baja voluntaria, finiquito por renuncia voluntaria, vacaciones no disfrutadas finiquito, pagas extras prorrateadas finiquito, descuento preaviso finiquito, liquidacion baja voluntaria en un flujo transparente y verificable.</p>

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
        <a href="/es/horas-trabajadas-calculadora">Calculadora de Horas Trabajadas y Horarios</a>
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

      <div className="finiquito-baja-faq">
        {esFiniquitoBajaFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={item.question} className="finiquito-baja-faq-item">
              <h3 className="finiquito-baja-faq-h3">
                <button
                  type="button"
                  className="finiquito-baja-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="finiquito-baja-faq-answer">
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
