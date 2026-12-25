"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { calculadoraSalarioDiarioIntegradoFaqs } from "./faq";
import "./style.css";

export default function CalculadoraSalarioDiarioIntegradoTool() {
  const [baseSalary, setBaseSalary] = useState("");
  const [period, setPeriod] = useState("mensual");
  const [startDate, setStartDate] = useState("");
  const [aguinaldoDays, setAguinaldoDays] = useState("");
  const [vacationDays, setVacationDays] = useState("");
  const [primaPct, setPrimaPct] = useState("");
  const [otherBenefits, setOtherBenefits] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const salaryNum = Number(baseSalary);
  const aguinaldoNum = Number(aguinaldoDays);
  const vacNum = Number(vacationDays);
  const primaNum = Number(primaPct);
  const extraNum = otherBenefits.trim() === "" ? 0 : Number(otherBenefits);
  const salaryValid = baseSalary.trim() !== "" && Number.isFinite(salaryNum) && salaryNum > 0;
  const dateValid = startDate.trim() !== "";
  const aguinaldoValid = aguinaldoDays.trim() !== "" && Number.isFinite(aguinaldoNum) && aguinaldoNum >= 0;
  const vacValid = vacationDays.trim() !== "" && Number.isFinite(vacNum) && vacNum >= 0;
  const primaValid = primaPct.trim() !== "" && Number.isFinite(primaNum) && primaNum >= 0;
  const allValid = salaryValid && dateValid && aguinaldoValid && vacValid && primaValid && Number.isFinite(extraNum) && extraNum >= 0;
  const result = useMemo(() => {
    if (!allValid) return null;
    const divisor = period === "semanal" ? 7 : period === "quincenal" ? 15 : 30;
    const dailyBase = salaryNum / divisor;
    const factor = 1 + (aguinaldoNum / 365) + ((vacNum * (primaNum / 100)) / 365);
    const sdi = dailyBase * factor + (extraNum / 30);
    const sbc = sdi;
    const uma25Cap = 25 * 117.31;
    const cotizacionBase = Math.min(sbc, uma25Cap);
    return { dailyBase, factor, sdi, sbc, cotizacionBase };
  }, [allValid, salaryNum, period, aguinaldoNum, vacNum, primaNum, extraNum]);

  return (
    <section className="salario-integrado-1" aria-label="Calculadora de Salario Diario Integrado">
      <h1 className="salario-integrado-2">Calculadora de Salario Diario Integrado (SDI) e IMSS</h1>

      <div className="salario-integrado-3">
        <div className="salario-integrado-4">
          <div className="salario-integrado-5">
            <label htmlFor="salario-integrado-salary" className="salario-integrado-6">Salario base (MXN)</label>
            <input id="salario-integrado-salary" type="number" min="0" step="0.01" value={baseSalary} onChange={(e) => setBaseSalary(e.target.value)} className="salario-integrado-7" aria-invalid={!salaryValid} />
            <div className="salario-integrado-9" role="alert">{!salaryValid ? "Por favor completa tu entrada." : ""}</div>
          </div>
          <div className="salario-integrado-5">
            <label htmlFor="salario-integrado-period" className="salario-integrado-6">Periodo de pago</label>
            <select id="salario-integrado-period" value={period} onChange={(e) => setPeriod(e.target.value)} className="salario-integrado-8">
              <option value="semanal">Semanal</option>
              <option value="quincenal">Quincenal</option>
              <option value="mensual">Mensual</option>
            </select>
          </div>
          <div className="salario-integrado-5">
            <label htmlFor="salario-integrado-date" className="salario-integrado-6">Fecha de inicio laboral</label>
            <input id="salario-integrado-date" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="salario-integrado-7" aria-invalid={!dateValid} />
            <div className="salario-integrado-9" role="alert">{!dateValid ? "Por favor completa tu entrada." : ""}</div>
          </div>
          <div className="salario-integrado-5">
            <label htmlFor="salario-integrado-ag" className="salario-integrado-6">Días de aguinaldo</label>
            <input id="salario-integrado-ag" type="number" min="0" step="1" value={aguinaldoDays} onChange={(e) => setAguinaldoDays(e.target.value)} className="salario-integrado-7" aria-invalid={!aguinaldoValid} />
            <div className="salario-integrado-9" role="alert">{!aguinaldoValid ? "Por favor completa tu entrada." : ""}</div>
          </div>
          <div className="salario-integrado-5">
            <label htmlFor="salario-integrado-vac" className="salario-integrado-6">Días de vacaciones</label>
            <input id="salario-integrado-vac" type="number" min="0" step="1" value={vacationDays} onChange={(e) => setVacationDays(e.target.value)} className="salario-integrado-7" aria-invalid={!vacValid} />
            <div className="salario-integrado-9" role="alert">{!vacValid ? "Por favor completa tu entrada." : ""}</div>
          </div>
          <div className="salario-integrado-5">
            <label htmlFor="salario-integrado-prima" className="salario-integrado-6">Prima vacacional (%)</label>
            <input id="salario-integrado-prima" type="number" min="0" step="0.1" value={primaPct} onChange={(e) => setPrimaPct(e.target.value)} className="salario-integrado-7" aria-invalid={!primaValid} />
            <div className="salario-integrado-9" role="alert">{!primaValid ? "Por favor completa tu entrada." : ""}</div>
          </div>
          <div className="salario-integrado-5">
            <label htmlFor="salario-integrado-extra" className="salario-integrado-6">Prestaciones fijas/variables (MXN/mes)</label>
            <input id="salario-integrado-extra" type="number" min="0" step="0.01" value={otherBenefits} onChange={(e) => setOtherBenefits(e.target.value)} className="salario-integrado-7" />
            <div className="salario-integrado-9">{""}</div>
          </div>
        </div>

        {result && (
          <div className="salario-integrado-10" aria-live="polite">
            <div className="salario-integrado-11">
            <div className="salario-integrado-12"><p className="salario-integrado-13">Salario diario base</p><p className="salario-integrado-14">${result.dailyBase.toFixed(2)}</p></div>
            <div className="salario-integrado-12"><p className="salario-integrado-13">Factor de integración</p><p className="salario-integrado-14">{result.factor.toFixed(4)}</p></div>
            <div className="salario-integrado-12"><p className="salario-integrado-13">SDI estimado</p><p className="salario-integrado-14">${result.sdi.toFixed(2)}</p></div>
            <div className="salario-integrado-12"><p className="salario-integrado-13">SBC IMSS</p><p className="salario-integrado-14">${result.sbc.toFixed(2)}</p></div>
            <div className="salario-integrado-12"><p className="salario-integrado-13">Base cotización (tope 25 UMA)</p><p className="salario-integrado-14">${result.cotizacionBase.toFixed(2)}</p></div>
            </div>
          </div>
        )}
      </div>

      <p className="salario-integrado-15">
        Con esta calculadora de salario diario integrado puedes revisar salario diario integrado y como calculo el salario diario integrado en México con actualización automática conforme escribes, sin botones de envío ni dependencias externas.
      </p>
      <p className="salario-integrado-15">
        El cálculo aplica las convenciones habituales de nómina mexicana (÷ 7 semanal, ÷ 15 quincenal y ÷ 30 mensual) y muestra avisos en español debajo de cada campo incompleto.
      </p>

      <h2 className="salario-integrado-16">Cómo usar calculadora de salario diario integrado paso a paso</h2>
      <p className="salario-integrado-15">Ingresa el monto base y selecciona el periodo correspondiente para ver el desglose inmediato en pantalla.</p>
      <p className="salario-integrado-15">Si borras un dato obligatorio, el aviso de validación reaparece en rojo y oculta resultados inválidos.</p>

      <h2 className="salario-integrado-16">Criterios de nómina en México y salario diario integrado</h2>
      <p className="salario-integrado-15">Comparar salario diario integrado frente a como calculo el salario diario integrado ayuda a interpretar recibos, jornadas y prestaciones sin confusiones.</p>
      <p className="salario-integrado-15">Verifica siempre los parámetros de tu contrato y el CFDI emitido por contabilidad.</p>

      <h2 className="salario-integrado-16">Ejemplos prácticos y casos de uso</h2>
      <p className="salario-integrado-15">Útil para empleados, reclutadores y áreas de nómina que requieren estimaciones rápidas en español.</p>
      <p className="salario-integrado-15">Permite contrastar escenarios de descanso pagado, antigüedad y deducciones en segundos.</p>

      <h2 className="salario-integrado-16">Precisión, límites y buenas prácticas</h2>
      <p className="salario-integrado-15">Esta herramienta ofrece estimaciones orientativas y no sustituye una asesoría fiscal o laboral formal.</p>
      <p className="salario-integrado-15">Consulta las tablas vigentes del SAT y del IMSS para cierres oficiales.</p>

      <div className="maintenance-1">
        <p>Estas calculadoras y herramientas también pueden ser útiles:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/es/calculadora-de-salario-diario">Calculadora de Salario Diario</a>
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

      <div className="salario-integrado-17">
        <h2 className="salario-integrado-16">Preguntas frecuentes</h2>
        {calculadoraSalarioDiarioIntegradoFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={item.question} className="salario-integrado-18">
              <h3 className="salario-integrado-19">
                <button
                  type="button"
                  className="salario-integrado-20"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="salario-integrado-21">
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
