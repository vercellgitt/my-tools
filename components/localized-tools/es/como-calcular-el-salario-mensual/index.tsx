"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { comoCalcularElSalarioMensualFaqs } from "./faq";
import "./style.css";

export default function ComoCalcularElSalarioMensualTool() {
  const [amount, setAmount] = useState("");
  const [sourcePeriod, setSourcePeriod] = useState("semanal");
  const [daysPerWeek, setDaysPerWeek] = useState("");
  const [weeksPerYear, setWeeksPerYear] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const amtNum = Number(amount);
  const daysNum = Number(daysPerWeek);
  const weeksNum = Number(weeksPerYear);
  const amtValid = amount.trim() !== "" && Number.isFinite(amtNum) && amtNum > 0;
  const daysValid = daysPerWeek.trim() !== "" && Number.isFinite(daysNum) && daysNum > 0 && daysNum <= 7;
  const weeksValid = weeksPerYear.trim() !== "" && Number.isFinite(weeksNum) && weeksNum > 0 && weeksNum <= 52;
  const allValid = amtValid && daysValid && weeksValid;
  const result = useMemo(() => {
    if (!allValid) return null;
    const weekly = sourcePeriod === "diario" ? amtNum * daysNum : sourcePeriod === "quincenal" ? (amtNum * 24) / weeksNum : amtNum;
    const annual = weekly * weeksNum;
    const monthly30 = (annual / 365) * 30;
    const monthlyAvg = annual / 12;
    return { weekly, annual, monthly30, monthlyAvg };
  }, [allValid, amtNum, sourcePeriod, daysNum, weeksNum]);

  return (
    <section className="salario-mensual-1" aria-label="Calculadora de Salario Mensual">
      <h1 className="salario-mensual-2">Cómo Calcular el Salario Mensual en México</h1>

      <div className="salario-mensual-3">
        <div className="salario-mensual-4">
          <div className="salario-mensual-5">
            <label htmlFor="salario-mensual-amt" className="salario-mensual-6">Monto base (MXN)</label>
            <input id="salario-mensual-amt" type="number" min="0" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} className="salario-mensual-7" aria-invalid={!amtValid} />
            <div className="salario-mensual-9" role="alert">{!amtValid ? "Por favor completa tu entrada." : ""}</div>
          </div>
          <div className="salario-mensual-5">
            <label htmlFor="salario-mensual-src" className="salario-mensual-6">Periodo de origen</label>
            <select id="salario-mensual-src" value={sourcePeriod} onChange={(e) => setSourcePeriod(e.target.value)} className="salario-mensual-8">
              <option value="diario">Diario</option>
              <option value="semanal">Semanal</option>
              <option value="quincenal">Quincenal</option>
            </select>
          </div>
          <div className="salario-mensual-5">
            <label htmlFor="salario-mensual-dpw" className="salario-mensual-6">Días laborales por semana</label>
            <input id="salario-mensual-dpw" type="number" min="1" max="7" value={daysPerWeek} onChange={(e) => setDaysPerWeek(e.target.value)} className="salario-mensual-7" aria-invalid={!daysValid} />
            <div className="salario-mensual-9" role="alert">{!daysValid ? "Por favor completa tu entrada." : ""}</div>
          </div>
          <div className="salario-mensual-5">
            <label htmlFor="salario-mensual-wpy" className="salario-mensual-6">Semanas laborales al año</label>
            <input id="salario-mensual-wpy" type="number" min="1" max="52" value={weeksPerYear} onChange={(e) => setWeeksPerYear(e.target.value)} className="salario-mensual-7" aria-invalid={!weeksValid} />
            <div className="salario-mensual-9" role="alert">{!weeksValid ? "Por favor completa tu entrada." : ""}</div>
          </div>
        </div>

        {result && (
          <div className="salario-mensual-10" aria-live="polite">
            <div className="salario-mensual-11">
            <div className="salario-mensual-12"><p className="salario-mensual-13">Mensual (base 30 días)</p><p className="salario-mensual-14">${result.monthly30.toFixed(2)}</p></div>
            <div className="salario-mensual-12"><p className="salario-mensual-13">Mensual promedio anual</p><p className="salario-mensual-14">${result.monthlyAvg.toFixed(2)}</p></div>
            <div className="salario-mensual-12"><p className="salario-mensual-13">Semanal</p><p className="salario-mensual-14">${result.weekly.toFixed(2)}</p></div>
            <div className="salario-mensual-12"><p className="salario-mensual-13">Anual</p><p className="salario-mensual-14">${result.annual.toFixed(2)}</p></div>
            </div>
          </div>
        )}
      </div>

      <p className="salario-mensual-15">
        Con esta como calcular el salario mensual puedes revisar como calcular mi salario mensual si me pagan por semana y como calcular mi salario mensual en México con actualización automática conforme escribes, sin botones de envío ni dependencias externas.
      </p>
      <p className="salario-mensual-15">
        El cálculo aplica las convenciones habituales de nómina mexicana (÷ 7 semanal, ÷ 15 quincenal y ÷ 30 mensual) y muestra avisos en español debajo de cada campo incompleto.
      </p>

      <h2 className="salario-mensual-16">Cómo usar como calcular el salario mensual paso a paso</h2>
      <p className="salario-mensual-15">Ingresa el monto base y selecciona el periodo correspondiente para ver el desglose inmediato en pantalla.</p>
      <p className="salario-mensual-15">Si borras un dato obligatorio, el aviso de validación reaparece en rojo y oculta resultados inválidos.</p>

      <h2 className="salario-mensual-16">Criterios de nómina en México y como calcular mi salario mensual si me pagan por semana</h2>
      <p className="salario-mensual-15">Comparar como calcular mi salario mensual si me pagan por semana frente a como calcular mi salario mensual ayuda a interpretar recibos, jornadas y prestaciones sin confusiones.</p>
      <p className="salario-mensual-15">Verifica siempre los parámetros de tu contrato y el CFDI emitido por contabilidad.</p>

      <h2 className="salario-mensual-16">Ejemplos prácticos y casos de uso</h2>
      <p className="salario-mensual-15">Útil para empleados, reclutadores y áreas de nómina que requieren estimaciones rápidas en español.</p>
      <p className="salario-mensual-15">Permite contrastar escenarios de descanso pagado, antigüedad y deducciones en segundos.</p>

      <h2 className="salario-mensual-16">Precisión, límites y buenas prácticas</h2>
      <p className="salario-mensual-15">Esta herramienta ofrece estimaciones orientativas y no sustituye una asesoría fiscal o laboral formal.</p>
      <p className="salario-mensual-15">Consulta las tablas vigentes del SAT y del IMSS para cierres oficiales.</p>

      <div className="maintenance-1">
        <p>Estas calculadoras y herramientas también pueden ser útiles:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/es/calculadora-de-salario-diario">Calculadora de Salario Diario</a>
        <a href="/es/calculadora-de-salario-diario-integrado">Calculadora de Salario Diario Integrado</a>
        <a href="/es/calcular-salario-mensual-neto">Calculadora de Salario Mensual Neto</a>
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

      <div className="salario-mensual-17">
        <h2 className="salario-mensual-16">Preguntas frecuentes</h2>
        {comoCalcularElSalarioMensualFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={item.question} className="salario-mensual-18">
              <h3 className="salario-mensual-19">
                <button
                  type="button"
                  className="salario-mensual-20"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="salario-mensual-21">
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
