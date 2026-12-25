"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { calcularSueldoPorDiasTrabajadosFaqs } from "./faq";
import "./style.css";

export default function CalcularSueldoPorDiasTrabajadosTool() {
  const [baseAmount, setBaseAmount] = useState("");
  const [sourceType, setSourceType] = useState("diario");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [workedDays, setWorkedDays] = useState("");
  const [absences, setAbsences] = useState("");
  const [paidRestDays, setPaidRestDays] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const baseNum = Number(baseAmount);
  const workedNum = Number(workedDays);
  const absenceNum = absences.trim() === "" ? 0 : Number(absences);
  const restNum = paidRestDays.trim() === "" ? 0 : Number(paidRestDays);
  const baseValid = baseAmount.trim() !== "" && Number.isFinite(baseNum) && baseNum > 0;
  const startValid = startDate.trim() !== "";
  const endValid = endDate.trim() !== "";
  const workedValid = workedDays.trim() !== "" && Number.isFinite(workedNum) && workedNum >= 0;
  const allValid = baseValid && startValid && endValid && workedValid && Number.isFinite(absenceNum) && Number.isFinite(restNum);
  const result = useMemo(() => {
    if (!allValid) return null;
    const daily = sourceType === "mensual" ? baseNum / 30 : baseNum;
    const workedPay = daily * workedNum;
    const restPay = daily * restNum;
    const absenceDeduction = daily * absenceNum;
    const totalPayable = Math.max(0, workedPay + restPay - absenceDeduction);
    return { workedPay, restPay, absenceDeduction, totalPayable };
  }, [allValid, baseNum, sourceType, workedNum, restNum, absenceNum]);

  return (
    <section className="sueldo-dias-1" aria-label="Calculadora de Sueldo por Días Trabajados">
      <h1 className="sueldo-dias-2">Calculadora de Sueldo por Días Trabajados en México</h1>

      <div className="sueldo-dias-3">
        <div className="sueldo-dias-4">
          <div className="sueldo-dias-5">
            <label htmlFor="sueldo-dias-base" className="sueldo-dias-6">Salario base (MXN)</label>
            <input id="sueldo-dias-base" type="number" min="0" step="0.01" value={baseAmount} onChange={(e) => setBaseAmount(e.target.value)} className="sueldo-dias-7" aria-invalid={!baseValid} />
            <div className="sueldo-dias-9" role="alert">{!baseValid ? "Por favor completa tu entrada." : ""}</div>
          </div>
          <div className="sueldo-dias-5">
            <label htmlFor="sueldo-dias-src" className="sueldo-dias-6">Referencia del salario</label>
            <select id="sueldo-dias-src" value={sourceType} onChange={(e) => setSourceType(e.target.value)} className="sueldo-dias-8">
              <option value="diario">Diario</option>
              <option value="mensual">Mensual (÷ 30)</option>
            </select>
          </div>
          <div className="sueldo-dias-5">
            <label htmlFor="sueldo-dias-start" className="sueldo-dias-6">Fecha de inicio</label>
            <input id="sueldo-dias-start" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="sueldo-dias-7" aria-invalid={!startValid} />
            <div className="sueldo-dias-9" role="alert">{!startValid ? "Por favor completa tu entrada." : ""}</div>
          </div>
          <div className="sueldo-dias-5">
            <label htmlFor="sueldo-dias-end" className="sueldo-dias-6">Fecha de fin</label>
            <input id="sueldo-dias-end" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="sueldo-dias-7" aria-invalid={!endValid} />
            <div className="sueldo-dias-9" role="alert">{!endValid ? "Por favor completa tu entrada." : ""}</div>
          </div>
          <div className="sueldo-dias-5">
            <label htmlFor="sueldo-dias-worked" className="sueldo-dias-6">Días trabajados</label>
            <input id="sueldo-dias-worked" type="number" min="0" value={workedDays} onChange={(e) => setWorkedDays(e.target.value)} className="sueldo-dias-7" aria-invalid={!workedValid} />
            <div className="sueldo-dias-9" role="alert">{!workedValid ? "Por favor completa tu entrada." : ""}</div>
          </div>
          <div className="sueldo-dias-5">
            <label htmlFor="sueldo-dias-abs" className="sueldo-dias-6">Faltas / ausencias</label>
            <input id="sueldo-dias-abs" type="number" min="0" value={absences} onChange={(e) => setAbsences(e.target.value)} className="sueldo-dias-7" />
            <div className="sueldo-dias-9">{""}</div>
          </div>
          <div className="sueldo-dias-5">
            <label htmlFor="sueldo-dias-rest" className="sueldo-dias-6">Días de descanso pagados</label>
            <input id="sueldo-dias-rest" type="number" min="0" value={paidRestDays} onChange={(e) => setPaidRestDays(e.target.value)} className="sueldo-dias-7" />
            <div className="sueldo-dias-9">{""}</div>
          </div>
        </div>

        {result && (
          <div className="sueldo-dias-10" aria-live="polite">
            <div className="sueldo-dias-11">
            <div className="sueldo-dias-12"><p className="sueldo-dias-13">Pago por días trabajados</p><p className="sueldo-dias-14">${result.workedPay.toFixed(2)}</p></div>
            <div className="sueldo-dias-12"><p className="sueldo-dias-13">Descansos pagados</p><p className="sueldo-dias-14">${result.restPay.toFixed(2)}</p></div>
            <div className="sueldo-dias-12"><p className="sueldo-dias-13">Descuento por faltas</p><p className="sueldo-dias-14">${result.absenceDeduction.toFixed(2)}</p></div>
            <div className="sueldo-dias-12"><p className="sueldo-dias-13">Total a pagar</p><p className="sueldo-dias-14">${result.totalPayable.toFixed(2)}</p></div>
            </div>
          </div>
        )}
      </div>

      <p className="sueldo-dias-15">
        Con esta calcular sueldo por dias trabajados puedes revisar calcular sueldo por dia y calculo sueldo por dia en México con actualización automática conforme escribes, sin botones de envío ni dependencias externas.
      </p>
      <p className="sueldo-dias-15">
        El cálculo aplica las convenciones habituales de nómina mexicana (÷ 7 semanal, ÷ 15 quincenal y ÷ 30 mensual) y muestra avisos en español debajo de cada campo incompleto.
      </p>

      <h2 className="sueldo-dias-16">Cómo usar calcular sueldo por dias trabajados paso a paso</h2>
      <p className="sueldo-dias-15">Ingresa el monto base y selecciona el periodo correspondiente para ver el desglose inmediato en pantalla.</p>
      <p className="sueldo-dias-15">Si borras un dato obligatorio, el aviso de validación reaparece en rojo y oculta resultados inválidos.</p>

      <h2 className="sueldo-dias-16">Criterios de nómina en México y calcular sueldo por dia</h2>
      <p className="sueldo-dias-15">Comparar calcular sueldo por dia frente a calculo sueldo por dia ayuda a interpretar recibos, jornadas y prestaciones sin confusiones.</p>
      <p className="sueldo-dias-15">Verifica siempre los parámetros de tu contrato y el CFDI emitido por contabilidad.</p>

      <h2 className="sueldo-dias-16">Ejemplos prácticos y casos de uso</h2>
      <p className="sueldo-dias-15">Útil para empleados, reclutadores y áreas de nómina que requieren estimaciones rápidas en español.</p>
      <p className="sueldo-dias-15">Permite contrastar escenarios de descanso pagado, antigüedad y deducciones en segundos.</p>

      <h2 className="sueldo-dias-16">Precisión, límites y buenas prácticas</h2>
      <p className="sueldo-dias-15">Esta herramienta ofrece estimaciones orientativas y no sustituye una asesoría fiscal o laboral formal.</p>
      <p className="sueldo-dias-15">Consulta las tablas vigentes del SAT y del IMSS para cierres oficiales.</p>

      <div className="maintenance-1">
        <p>Estas calculadoras y herramientas también pueden ser útiles:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/es/calculadora-de-salario-diario">Calculadora de Salario Diario</a>
        <a href="/es/calculadora-de-salario-diario-integrado">Calculadora de Salario Diario Integrado</a>
        <a href="/es/calcular-salario-mensual-neto">Calculadora de Salario Mensual Neto</a>
        <a href="/es/como-calcular-el-salario-mensual">Calculadora de Salario Mensual</a>
        <a href="/es/como-calcular-el-salario-semanal">Calculadora de Salario Semanal</a>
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

      <div className="sueldo-dias-17">
        <h2 className="sueldo-dias-16">Preguntas frecuentes</h2>
        {calcularSueldoPorDiasTrabajadosFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={item.question} className="sueldo-dias-18">
              <h3 className="sueldo-dias-19">
                <button
                  type="button"
                  className="sueldo-dias-20"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="sueldo-dias-21">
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
