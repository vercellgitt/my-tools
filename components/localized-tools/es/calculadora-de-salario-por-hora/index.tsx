'use client';

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { esSalarioPorHoraFaqs } from "./faq";
import "./style.css";

export default function esSalarioPorHoraTool() {
  const [salary, setSalary] = useState("");
  const [period, setPeriod] = useState<"monthly" | "annual" | "weekly">("monthly");
  const [hoursPerWeek, setHoursPerWeek] = useState("");
  const [pagas, setPagas] = useState<"12" | "14">("12");
  const [taxRate, setTaxRate] = useState("");

  const salaryNum = Number(salary);
  const hoursNum = Number(hoursPerWeek);
  const taxNum = taxRate === "" ? 0 : Number(taxRate);

  const salaryValid = salary.trim() !== "" && !Number.isNaN(salaryNum) && salaryNum > 0;
  const hoursValid = hoursPerWeek.trim() !== "" && !Number.isNaN(hoursNum) && hoursNum > 0 && hoursNum <= 100;
  const isComplete = salaryValid && hoursValid;

  const annualGross = useMemo(() => {
    if (!isComplete) return 0;
    if (period === "annual") return salaryNum;
    if (period === "weekly") return salaryNum * 52;
    return salaryNum * (pagas === "14" ? 14 : 12);
  }, [isComplete, period, salaryNum, pagas]);

  const hourlyGross = isComplete ? annualGross / (hoursNum * 52) : 0;
  const dailyGross = hourlyGross * (hoursNum / 5);
  const weeklyGross = hourlyGross * hoursNum;
  const monthlyGross = annualGross / 12;
  const netEstimated = annualGross * (1 - Math.min(Math.max(taxNum, 0), 70) / 100);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className="salario-hora-wrap" aria-label="Calculadora de Salario por Hora">
      <h1 className="salario-hora-h1">Calculadora de Salario por Hora – Calcular Sueldo por Hora Online</h1>

      <div className="salario-hora-card">
        <div className="salario-hora-grid">
          <div className="salario-hora-field">
            <label htmlFor="salario-hora-salary" className="salario-hora-label">Salario base</label>
            <input id="salario-hora-salary" type="number" min="0" step="any" className="salario-hora-input" value={salary} onChange={(e) => setSalary(e.target.value)} aria-invalid={!salaryValid} />
            {!salaryValid && <p className="salario-hora-error" role="alert">Por favor, complete su entrada.</p>}
          </div>
          <div className="salario-hora-field">
            <label htmlFor="salario-hora-period" className="salario-hora-label">Frecuencia del salario</label>
            <select id="salario-hora-period" className="salario-hora-select" value={period} onChange={(e) => setPeriod(e.target.value as "monthly" | "annual" | "weekly")}>
              <option value="monthly">Mensual</option>
              <option value="annual">Anual</option>
              <option value="weekly">Semanal</option>
            </select>
          </div>
          <div className="salario-hora-field">
            <label htmlFor="salario-hora-hours" className="salario-hora-label">Horas semanales</label>
            <input id="salario-hora-hours" type="number" min="1" max="100" step="any" className="salario-hora-input" value={hoursPerWeek} onChange={(e) => setHoursPerWeek(e.target.value)} aria-invalid={!hoursValid} />
            {!hoursValid && <p className="salario-hora-error" role="alert">Por favor, complete su entrada.</p>}
          </div>
          <div className="salario-hora-field">
            <label htmlFor="salario-hora-tax" className="salario-hora-label">Retención estimada (% opcional)</label>
            <input id="salario-hora-tax" type="number" min="0" max="70" step="any" className="salario-hora-input" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} />
          </div>
        </div>
        <div className="salario-hora-presets">
          <button type="button" className="salario-hora-preset-btn" aria-pressed={pagas === "12"} onClick={() => setPagas("12")}>12 pagas</button>
          <button type="button" className="salario-hora-preset-btn" aria-pressed={pagas === "14"} onClick={() => setPagas("14")}>14 pagas</button>
        </div>
                {isComplete && (
          <div className="salario-hora-results" aria-live="polite">
            <div className="salario-hora-results-grid">
              <div className="salario-hora-metric"><span className="salario-hora-metric-label">Salario / hora</span><span className="salario-hora-metric-value">{hourlyGross.toFixed(2)} €</span></div>
              <div className="salario-hora-metric"><span className="salario-hora-metric-label">Diario</span><span className="salario-hora-metric-value">{dailyGross.toFixed(2)} €</span></div>
              <div className="salario-hora-metric"><span className="salario-hora-metric-label">Semanal</span><span className="salario-hora-metric-value">{weeklyGross.toFixed(2)} €</span></div>
              <div className="salario-hora-metric"><span className="salario-hora-metric-label">Mensual</span><span className="salario-hora-metric-value">{monthlyGross.toFixed(2)} €</span></div>
              <div className="salario-hora-metric"><span className="salario-hora-metric-label">Anual bruto</span><span className="salario-hora-metric-value">{annualGross.toFixed(2)} €</span></div>
              <div className="salario-hora-metric"><span className="salario-hora-metric-label">Anual neto est.</span><span className="salario-hora-metric-value">{netEstimated.toFixed(2)} €</span></div>
            </div>
          </div>
        )}
      </div>

      <div className="salario-hora-lead-copy">
        <p>Esta herramienta de Calcular salario por hora, calculadora de sueldo por hora, calculadora de salario por hora, calculadora sueldo por hora, calculo de sueldo por hora ofrece cálculos instantáneos sin botones ni recargas, ideal para consultas rápidas.</p>
        <p>Incluye referencias sobre Calcular salario por hora, calculadora de sueldo por hora, calculadora de salario por hora, calculadora sueldo por hora, calculo de sueldo por hora, calculo del salario por hora para comparar jornadas, recargos y liquidaciones con claridad.</p>
      </div>

      

      <article className="salario-hora-article">
        <h2>Cómo usar Calculadora de Salario por Hora</h2>
        <p>Completa los campos requeridos para ver el resultado automático al instante. Cada entrada valida su formato de forma independiente.</p>
        <p>Cubre términos clave como Calcular salario por hora, calculadora de sueldo por hora, calculadora de salario por hora, calculadora sueldo por hora, calculo de sueldo por hora sin depender de APIs externas ni servidores lentos.</p>

        <h2>Características principales y precisión</h2>
        <p>Diseñada para carga ultrarrápida, accesibilidad completa y compatibilidad con exportación estática en Next.js.</p>
        <p>Integra conceptos de Calcular salario por hora, calculadora de sueldo por hora, calculadora de salario por hora, calculadora sueldo por hora, calculo de sueldo por hora, calculo del salario por hora en un flujo transparente y verificable.</p>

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
        <a href="/es/a-cuanto-se-paga-la-hora-extra">Calculadora de Horas Extras</a>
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

      <div className="salario-hora-faq">
        {esSalarioPorHoraFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={item.question} className="salario-hora-faq-item">
              <h3 className="salario-hora-faq-h3">
                <button
                  type="button"
                  className="salario-hora-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="salario-hora-faq-answer">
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
