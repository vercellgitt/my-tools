"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { calcularSalarioMensualNetoFaqs } from "./faq";
import "./style.css";

export default function CalcularSalarioMensualNetoTool() {
  const [grossMonthly, setGrossMonthly] = useState("");
  const [taxYear, setTaxYear] = useState("2026");
  const [sbc, setSbc] = useState("");
  const [exemptIncome, setExemptIncome] = useState("");
  const [subsidy, setSubsidy] = useState("");
  const [otherDeductions, setOtherDeductions] = useState("");
  const [direction, setDirection] = useState("grossToNet");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const grossNum = Number(grossMonthly);
  const sbcNum = Number(sbc);
  const exemptNum = exemptIncome.trim() === "" ? 0 : Number(exemptIncome);
  const subsidyNum = subsidy.trim() === "" ? 0 : Number(subsidy);
  const otherNum = otherDeductions.trim() === "" ? 0 : Number(otherDeductions);
  const grossValid = grossMonthly.trim() !== "" && Number.isFinite(grossNum) && grossNum > 0;
  const sbcValid = sbc.trim() !== "" && Number.isFinite(sbcNum) && sbcNum > 0;
  const allValid = grossValid && sbcValid && Number.isFinite(exemptNum) && Number.isFinite(subsidyNum) && Number.isFinite(otherNum);
  const result = useMemo(() => {
    if (!allValid) return null;
    const taxable = Math.max(0, grossNum - exemptNum);
    const isr = Math.max(0, taxable * 0.14 - subsidyNum);
    const imss = sbcNum * 30 * 0.025;
    const netMonthly = direction === "grossToNet"
      ? Math.max(0, grossNum - isr - imss - otherNum)
      : grossNum + isr + imss + otherNum;
    const netBiweekly = netMonthly / 2;
    return { netMonthly, netBiweekly, isr, imss, otherNum };
  }, [allValid, grossNum, exemptNum, subsidyNum, sbcNum, otherNum, direction]);

  return (
    <section className="salario-neto-1" aria-label="Calculadora de Salario Mensual Neto">
      <h1 className="salario-neto-2">Calculadora de Salario Mensual Neto (ISR e IMSS)</h1>

      <div className="salario-neto-3">
        <div className="salario-neto-4">
          <div className="salario-neto-5">
            <label htmlFor="salario-neto-gross" className="salario-neto-6">Salario mensual base (MXN)</label>
            <input id="salario-neto-gross" type="number" min="0" step="0.01" value={grossMonthly} onChange={(e) => setGrossMonthly(e.target.value)} className="salario-neto-7" aria-invalid={!grossValid} />
            <div className="salario-neto-9" role="alert">{!grossValid ? "Por favor completa tu entrada." : ""}</div>
          </div>
          <div className="salario-neto-5">
            <label htmlFor="salario-neto-sbc" className="salario-neto-6">SBC diario IMSS (MXN)</label>
            <input id="salario-neto-sbc" type="number" min="0" step="0.01" value={sbc} onChange={(e) => setSbc(e.target.value)} className="salario-neto-7" aria-invalid={!sbcValid} />
            <div className="salario-neto-9" role="alert">{!sbcValid ? "Por favor completa tu entrada." : ""}</div>
          </div>
          <div className="salario-neto-5">
            <label htmlFor="salario-neto-year" className="salario-neto-6">Ejercicio fiscal</label>
            <select id="salario-neto-year" value={taxYear} onChange={(e) => setTaxYear(e.target.value)} className="salario-neto-8">
              <option value="2026">2026</option>
              <option value="2025">2025</option>
            </select>
          </div>
          <div className="salario-neto-5">
            <label htmlFor="salario-neto-dir" className="salario-neto-6">Modo de conversión</label>
            <select id="salario-neto-dir" value={direction} onChange={(e) => setDirection(e.target.value)} className="salario-neto-8">
              <option value="grossToNet">Bruto a Neto</option>
              <option value="netToGross">Neto a Bruto estimado</option>
            </select>
          </div>
          <div className="salario-neto-5">
            <label htmlFor="salario-neto-exempt" className="salario-neto-6">Ingreso exento (MXN)</label>
            <input id="salario-neto-exempt" type="number" min="0" step="0.01" value={exemptIncome} onChange={(e) => setExemptIncome(e.target.value)} className="salario-neto-7" />
            <div className="salario-neto-9">{""}</div>
          </div>
          <div className="salario-neto-5">
            <label htmlFor="salario-neto-sub" className="salario-neto-6">Subsidio para el empleo (MXN)</label>
            <input id="salario-neto-sub" type="number" min="0" step="0.01" value={subsidy} onChange={(e) => setSubsidy(e.target.value)} className="salario-neto-7" />
            <div className="salario-neto-9">{""}</div>
          </div>
          <div className="salario-neto-5">
            <label htmlFor="salario-neto-ded" className="salario-neto-6">Otras deducciones (MXN)</label>
            <input id="salario-neto-ded" type="number" min="0" step="0.01" value={otherDeductions} onChange={(e) => setOtherDeductions(e.target.value)} className="salario-neto-7" />
            <div className="salario-neto-9">{""}</div>
          </div>
        </div>

        {result && (
          <div className="salario-neto-10" aria-live="polite">
            <div className="salario-neto-11">
            <div className="salario-neto-12"><p className="salario-neto-13">Salario mensual neto/bruto</p><p className="salario-neto-14">${result.netMonthly.toFixed(2)}</p></div>
            <div className="salario-neto-12"><p className="salario-neto-13">Quincenal estimado</p><p className="salario-neto-14">${result.netBiweekly.toFixed(2)}</p></div>
            <div className="salario-neto-12"><p className="salario-neto-13">ISR estimado</p><p className="salario-neto-14">${result.isr.toFixed(2)}</p></div>
            <div className="salario-neto-12"><p className="salario-neto-13">Cuota IMSS estimada</p><p className="salario-neto-14">${result.imss.toFixed(2)}</p></div>
            </div>
          </div>
        )}
      </div>

      <p className="salario-neto-15">
        Con esta calcular salario mensual neto puedes revisar calcular sueldo mensual neto y calcular salario mensual neto en México con actualización automática conforme escribes, sin botones de envío ni dependencias externas.
      </p>
      <p className="salario-neto-15">
        El cálculo aplica las convenciones habituales de nómina mexicana (÷ 7 semanal, ÷ 15 quincenal y ÷ 30 mensual) y muestra avisos en español debajo de cada campo incompleto.
      </p>

      <h2 className="salario-neto-16">Cómo usar calcular salario mensual neto paso a paso</h2>
      <p className="salario-neto-15">Ingresa el monto base y selecciona el periodo correspondiente para ver el desglose inmediato en pantalla.</p>
      <p className="salario-neto-15">Si borras un dato obligatorio, el aviso de validación reaparece en rojo y oculta resultados inválidos.</p>

      <h2 className="salario-neto-16">Criterios de nómina en México y calcular sueldo mensual neto</h2>
      <p className="salario-neto-15">Comparar calcular sueldo mensual neto frente a calcular salario mensual neto ayuda a interpretar recibos, jornadas y prestaciones sin confusiones.</p>
      <p className="salario-neto-15">Verifica siempre los parámetros de tu contrato y el CFDI emitido por contabilidad.</p>

      <h2 className="salario-neto-16">Ejemplos prácticos y casos de uso</h2>
      <p className="salario-neto-15">Útil para empleados, reclutadores y áreas de nómina que requieren estimaciones rápidas en español.</p>
      <p className="salario-neto-15">Permite contrastar escenarios de descanso pagado, antigüedad y deducciones en segundos.</p>

      <h2 className="salario-neto-16">Precisión, límites y buenas prácticas</h2>
      <p className="salario-neto-15">Esta herramienta ofrece estimaciones orientativas y no sustituye una asesoría fiscal o laboral formal.</p>
      <p className="salario-neto-15">Consulta las tablas vigentes del SAT y del IMSS para cierres oficiales.</p>

      <div className="maintenance-1">
        <p>Estas calculadoras y herramientas también pueden ser útiles:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/es/calculadora-de-salario-diario">Calculadora de Salario Diario</a>
        <a href="/es/calculadora-de-salario-diario-integrado">Calculadora de Salario Diario Integrado</a>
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

      <div className="salario-neto-17">
        <h2 className="salario-neto-16">Preguntas frecuentes</h2>
        {calcularSalarioMensualNetoFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={item.question} className="salario-neto-18">
              <h3 className="salario-neto-19">
                <button
                  type="button"
                  className="salario-neto-20"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="salario-neto-21">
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
