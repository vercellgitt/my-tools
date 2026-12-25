"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { calculadoraSalarioDiarioFaqs } from "./faq";
import "./style.css";

export default function CalculadoraSalarioDiarioTool() {
  const [amount, setAmount] = useState("");
  const [period, setPeriod] = useState("mensual");
  const [basis, setBasis] = useState("calendario");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const amountNum = Number(amount);
  const amountValid = amount.trim() !== "" && Number.isFinite(amountNum) && amountNum > 0;
  const result = useMemo(() => {
    if (!amountValid) return null;
    const divisor = period === "semanal" ? 7 : period === "quincenal" ? 15 : 30;
    const daily = amountNum / divisor;
    const workDays = basis === "laborales" ? 5 : 6;
    const monthly = period === "mensual" ? amountNum : period === "semanal" ? amountNum * 4.3333 : amountNum * 2;
    const workDayIncome = monthly / (workDays * 4.3333);
    const hourly = daily / 8;
    return { daily, workDayIncome, hourly };
  }, [amountValid, amountNum, period, basis]);

  return (
    <section className="salario-diario-1" aria-label="Calculadora de Salario Diario">
      <h1 className="salario-diario-2">Calculadora de Salario Diario en México</h1>

      <div className="salario-diario-3">
        <div className="salario-diario-4">
          <div className="salario-diario-5">
            <label htmlFor="salario-diario-amount" className="salario-diario-6">Monto del salario (MXN)</label>
            <input id="salario-diario-amount" type="number" min="0" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} className="salario-diario-7" aria-invalid={!amountValid} aria-describedby="salario-diario-err-amount" />
            <div id="salario-diario-err-amount" className="salario-diario-9" role="alert">{!amountValid ? "Por favor completa tu entrada." : ""}</div>
          </div>
          <div className="salario-diario-5">
            <label htmlFor="salario-diario-period" className="salario-diario-6">Periodo de pago</label>
            <select id="salario-diario-period" value={period} onChange={(e) => setPeriod(e.target.value)} className="salario-diario-8">
              <option value="semanal">Semanal (÷ 7)</option>
              <option value="quincenal">Quincenal (÷ 15)</option>
              <option value="mensual">Mensual (÷ 30)</option>
            </select>
          </div>
          <div className="salario-diario-5">
            <label htmlFor="salario-diario-basis" className="salario-diario-6">Base de cálculo</label>
            <select id="salario-diario-basis" value={basis} onChange={(e) => setBasis(e.target.value)} className="salario-diario-8">
              <option value="calendario">Días calendario</option>
              <option value="laborales">Días laborales</option>
            </select>
          </div>
        </div>

        {result && (
          <div className="salario-diario-10" aria-live="polite">
            <div className="salario-diario-11">
            <div className="salario-diario-12"><p className="salario-diario-13">Salario diario</p><p className="salario-diario-14">${result.daily.toFixed(2)}</p></div>
            <div className="salario-diario-12"><p className="salario-diario-13">Ingreso por día laboral</p><p className="salario-diario-14">${result.workDayIncome.toFixed(2)}</p></div>
            <div className="salario-diario-12"><p className="salario-diario-13">Ingreso por hora (8h)</p><p className="salario-diario-14">${result.hourly.toFixed(2)}</p></div>
            </div>
          </div>
        )}
      </div>

      <p className="salario-diario-15">
        Con esta calculadora de salario diario puedes revisar salario diario y sueldo diario en México con actualización automática conforme escribes, sin botones de envío ni dependencias externas.
      </p>
      <p className="salario-diario-15">
        El cálculo aplica las convenciones habituales de nómina mexicana (÷ 7 semanal, ÷ 15 quincenal y ÷ 30 mensual) y muestra avisos en español debajo de cada campo incompleto.
      </p>

      <h2 className="salario-diario-16">Cómo usar calculadora de salario diario paso a paso</h2>
      <p className="salario-diario-15">Ingresa el monto base y selecciona el periodo correspondiente para ver el desglose inmediato en pantalla.</p>
      <p className="salario-diario-15">Si borras un dato obligatorio, el aviso de validación reaparece en rojo y oculta resultados inválidos.</p>

      <h2 className="salario-diario-16">Criterios de nómina en México y salario diario</h2>
      <p className="salario-diario-15">Comparar salario diario frente a sueldo diario ayuda a interpretar recibos, jornadas y prestaciones sin confusiones.</p>
      <p className="salario-diario-15">Verifica siempre los parámetros de tu contrato y el CFDI emitido por contabilidad.</p>

      <h2 className="salario-diario-16">Ejemplos prácticos y casos de uso</h2>
      <p className="salario-diario-15">Útil para empleados, reclutadores y áreas de nómina que requieren estimaciones rápidas en español.</p>
      <p className="salario-diario-15">Permite contrastar escenarios de descanso pagado, antigüedad y deducciones en segundos.</p>

      <h2 className="salario-diario-16">Precisión, límites y buenas prácticas</h2>
      <p className="salario-diario-15">Esta herramienta ofrece estimaciones orientativas y no sustituye una asesoría fiscal o laboral formal.</p>
      <p className="salario-diario-15">Consulta las tablas vigentes del SAT y del IMSS para cierres oficiales.</p>

      <div className="maintenance-1">
        <p>Estas calculadoras y herramientas también pueden ser útiles:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/es/calculadora-de-salario-diario-integrado">Calculadora de Salario Diario Integrado</a>
        <a href="/es/calcular-salario-mensual-neto">Calculadora de Salario Mensual Neto</a>
        <a href="/es/como-calcular-el-salario-mensual">Calculadora de Salario Mensual</a>
        <a href="/es/como-calcular-el-salario-semanal">Calculadora de Salario Semanal</a>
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

      <div className="salario-diario-17">
        <h2 className="salario-diario-16">Preguntas frecuentes</h2>
        {calculadoraSalarioDiarioFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={item.question} className="salario-diario-18">
              <h3 className="salario-diario-19">
                <button
                  type="button"
                  className="salario-diario-20"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="salario-diario-21">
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
