"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { comoCalcularElSalarioSemanalFaqs } from "./faq";
import "./style.css";

export default function ComoCalcularElSalarioSemanalTool() {
  const [baseAmount, setBaseAmount] = useState("");
  const [sourceType, setSourceType] = useState("diario");
  const [workDays, setWorkDays] = useState("");
  const [paidRestDay, setPaidRestDay] = useState("si");
  const [extraIncome, setExtraIncome] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const baseNum = Number(baseAmount);
  const daysNum = Number(workDays);
  const extraNum = extraIncome.trim() === "" ? 0 : Number(extraIncome);
  const baseValid = baseAmount.trim() !== "" && Number.isFinite(baseNum) && baseNum > 0;
  const daysValid = workDays.trim() !== "" && Number.isFinite(daysNum) && daysNum >= 1 && daysNum <= 6;
  const allValid = baseValid && daysValid && Number.isFinite(extraNum) && extraNum >= 0;
  const result = useMemo(() => {
    if (!allValid) return null;
    const daily = sourceType === "mensual" ? baseNum / 30 : baseNum;
    const baseWeekly = daily * daysNum;
    const restPay = paidRestDay === "si" ? daily : 0;
    const totalWeekly = baseWeekly + restPay + extraNum;
    return { baseWeekly, restPay, totalWeekly };
  }, [allValid, baseNum, sourceType, daysNum, paidRestDay, extraNum]);

  return (
    <section className="salario-semanal-1" aria-label="Calculadora de Salario Semanal">
      <h1 className="salario-semanal-2">Cómo Calcular el Salario Semanal y Descanso Pagado</h1>

      <div className="salario-semanal-3">
        <div className="salario-semanal-4">
          <div className="salario-semanal-5">
            <label htmlFor="salario-semanal-base" className="salario-semanal-6">Salario base (MXN)</label>
            <input id="salario-semanal-base" type="number" min="0" step="0.01" value={baseAmount} onChange={(e) => setBaseAmount(e.target.value)} className="salario-semanal-7" aria-invalid={!baseValid} />
            <div className="salario-semanal-9" role="alert">{!baseValid ? "Por favor completa tu entrada." : ""}</div>
          </div>
          <div className="salario-semanal-5">
            <label htmlFor="salario-semanal-src" className="salario-semanal-6">Referencia del salario</label>
            <select id="salario-semanal-src" value={sourceType} onChange={(e) => setSourceType(e.target.value)} className="salario-semanal-8">
              <option value="diario">Diario</option>
              <option value="mensual">Mensual (÷ 30)</option>
            </select>
          </div>
          <div className="salario-semanal-5">
            <label htmlFor="salario-semanal-days" className="salario-semanal-6">Días trabajados en la semana</label>
            <input id="salario-semanal-days" type="number" min="1" max="6" value={workDays} onChange={(e) => setWorkDays(e.target.value)} className="salario-semanal-7" aria-invalid={!daysValid} />
            <div className="salario-semanal-9" role="alert">{!daysValid ? "Por favor completa tu entrada." : ""}</div>
          </div>
          <div className="salario-semanal-5">
            <label htmlFor="salario-semanal-rest" className="salario-semanal-6">Descanso pagado (séptimo día)</label>
            <select id="salario-semanal-rest" value={paidRestDay} onChange={(e) => setPaidRestDay(e.target.value)} className="salario-semanal-8">
              <option value="si">Sí</option>
              <option value="no">No</option>
            </select>
          </div>
          <div className="salario-semanal-5">
            <label htmlFor="salario-semanal-extra" className="salario-semanal-6">Ingresos extra (MXN)</label>
            <input id="salario-semanal-extra" type="number" min="0" step="0.01" value={extraIncome} onChange={(e) => setExtraIncome(e.target.value)} className="salario-semanal-7" />
            <div className="salario-semanal-9">{""}</div>
          </div>
        </div>

        {result && (
          <div className="salario-semanal-10" aria-live="polite">
            <div className="salario-semanal-11">
            <div className="salario-semanal-12"><p className="salario-semanal-13">Salario semanal base</p><p className="salario-semanal-14">${result.baseWeekly.toFixed(2)}</p></div>
            <div className="salario-semanal-12"><p className="salario-semanal-13">Descanso pagado</p><p className="salario-semanal-14">${result.restPay.toFixed(2)}</p></div>
            <div className="salario-semanal-12"><p className="salario-semanal-13">Total semanal</p><p className="salario-semanal-14">${result.totalWeekly.toFixed(2)}</p></div>
            </div>
          </div>
        )}
      </div>

      <p className="salario-semanal-15">
        Con esta como calcular el salario semanal puedes revisar como se calcula el salario semanal y como calcular el salario semanal en México con actualización automática conforme escribes, sin botones de envío ni dependencias externas.
      </p>
      <p className="salario-semanal-15">
        El cálculo aplica las convenciones habituales de nómina mexicana (÷ 7 semanal, ÷ 15 quincenal y ÷ 30 mensual) y muestra avisos en español debajo de cada campo incompleto.
      </p>

      <h2 className="salario-semanal-16">Cómo usar como calcular el salario semanal paso a paso</h2>
      <p className="salario-semanal-15">Ingresa el monto base y selecciona el periodo correspondiente para ver el desglose inmediato en pantalla.</p>
      <p className="salario-semanal-15">Si borras un dato obligatorio, el aviso de validación reaparece en rojo y oculta resultados inválidos.</p>

      <h2 className="salario-semanal-16">Criterios de nómina en México y como se calcula el salario semanal</h2>
      <p className="salario-semanal-15">Comparar como se calcula el salario semanal frente a como calcular el salario semanal ayuda a interpretar recibos, jornadas y prestaciones sin confusiones.</p>
      <p className="salario-semanal-15">Verifica siempre los parámetros de tu contrato y el CFDI emitido por contabilidad.</p>

      <h2 className="salario-semanal-16">Ejemplos prácticos y casos de uso</h2>
      <p className="salario-semanal-15">Útil para empleados, reclutadores y áreas de nómina que requieren estimaciones rápidas en español.</p>
      <p className="salario-semanal-15">Permite contrastar escenarios de descanso pagado, antigüedad y deducciones en segundos.</p>

      <h2 className="salario-semanal-16">Precisión, límites y buenas prácticas</h2>
      <p className="salario-semanal-15">Esta herramienta ofrece estimaciones orientativas y no sustituye una asesoría fiscal o laboral formal.</p>
      <p className="salario-semanal-15">Consulta las tablas vigentes del SAT y del IMSS para cierres oficiales.</p>

      <div className="maintenance-1">
        <p>Estas calculadoras y herramientas también pueden ser útiles:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/es/calculadora-de-salario-diario">Calculadora de Salario Diario</a>
        <a href="/es/calculadora-de-salario-diario-integrado">Calculadora de Salario Diario Integrado</a>
        <a href="/es/calcular-salario-mensual-neto">Calculadora de Salario Mensual Neto</a>
        <a href="/es/como-calcular-el-salario-mensual">Calculadora de Salario Mensual</a>
        <a href="/es/calcular-sueldo-por-dias-trabajados">Calculadora de Sueldo por Días Trabajados</a>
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
            `),
          }}
        />
      </div>

      <div className="salario-semanal-17">
        <h2 className="salario-semanal-16">Preguntas frecuentes</h2>
        {comoCalcularElSalarioSemanalFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={item.question} className="salario-semanal-18">
              <h3 className="salario-semanal-19">
                <button
                  type="button"
                  className="salario-semanal-20"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="salario-semanal-21">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
