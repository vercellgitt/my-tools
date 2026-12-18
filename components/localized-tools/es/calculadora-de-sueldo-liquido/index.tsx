"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { esSueldoLiquidoFaqs } from "./faq";
import "./style.css";

interface FormValues {
  nominal: string;
  hijos: string;
  conyuge: string;
  solidaridad: string;
  cajaProf: string;
  tickets: string;
  horasExtras: string;
}

const INITIAL_VALUES: FormValues = {
    nominal: "",
    hijos: "",
    conyuge: "",
    solidaridad: "",
    cajaProf: "",
    tickets: "",
    horasExtras: "",
};

export default function ToolComponent() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleChange = (field: keyof FormValues, val: string) => {
    setValues((prev) => ({ ...prev, [field]: val }));
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
  };

  const isComplete = values.nominal.trim() !== "" && values.hijos.trim() !== "" && values.conyuge.trim() !== "" && values.solidaridad.trim() !== "" && values.cajaProf.trim() !== "" && values.tickets.trim() !== "" && values.horasExtras.trim() !== "";

  const results = useMemo(() => {
    if (!isComplete) return null;
    const nominal = parseFloat(values.nominal) || 0;
    const extras = parseFloat(values.horasExtras) || 0;
    const hijos = parseInt(values.hijos, 10) || 0;
    const solidaridad = parseFloat(values.solidaridad) || 0;
    const cajaProf = parseFloat(values.cajaProf) || 0;
    const tickets = parseFloat(values.tickets) || 0;
    const conyugePct = values.conyuge === "si" ? 0.02 : 0;
    const totalNominal = nominal + extras;
    const bps = totalNominal * 0.15;
    const fonasaRate = 0.045 + (hijos > 0 ? 0.015 : 0) + conyugePct;
    const fonasa = totalNominal * fonasaRate;
    const frl = totalNominal * 0.001;
    const irpf = totalNominal > 43000 ? (totalNominal - 43000) * 0.15 : 0;
    const totalDed = bps + fonasa + frl + irpf + solidaridad + cajaProf;
    const liquido = Math.max(0, totalNominal - totalDed + tickets);
    return {
      primaryLabel: "Sueldo Líquido Mensual ($ UYU)",
      primaryVal: liquido,
      grossVal: totalNominal,
      deductionsVal: irpf,
      socialVal: bps + fonasa + frl,
      totalDedVal: totalDed,
      annualNet: liquido * 12,
      rows: [
        { concept: "Sueldo nominal + horas extras", amount: totalNominal },
        { concept: "BPS aporte jubilatorio (15%)", amount: bps },
        { concept: `FONASA (${(fonasaRate * 100).toFixed(1)}%)`, amount: fonasa },
        { concept: "FRL (0.1%)", amount: frl },
        { concept: "IRPF estimado por franjas", amount: irpf },
        { concept: "Otras deducciones / Fondo Solidaridad", amount: solidaridad + cajaProf },
        { concept: "Tickets de alimentación", amount: tickets },
        { concept: "Sueldo líquido final", amount: liquido },
        { concept: "Aguinaldo estimado (1/12 mensual)", amount: totalNominal / 12 },
      ],
    };
  }, [isComplete, values]);

  const handleCopy = () => {
    if (!results) return;
    const text = results.rows
      .map((r) => `${r.concept}: ${r.amount.toFixed(2)}`)
      .join("\n");
    navigator.clipboard?.writeText(text);
  };

  const formatNum = (n: number) =>
    n.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="sueldo-liquido-1">
      <h1 className="sueldo-liquido-2">Calculadora de Sueldo Líquido en Uruguay (Nominal a Líquido)</h1>

      <section className="sueldo-liquido-3" aria-label="Formulario de cálculo automático">
        <div className="sueldo-liquido-4">
          <div className="sueldo-liquido-5">
            <label htmlFor="sueldo-liquido-nominal" className="sueldo-liquido-6">Sueldo nominal mensual ($ UYU)</label>
            <input
              id="sueldo-liquido-nominal"
              type="number"
              className="sueldo-liquido-7"
              value={values.nominal}
              onChange={(e) => handleChange("nominal", e.target.value)}
              placeholder="Ej. 55000"
              min="1"
              aria-invalid={!values.nominal}
            />
            {!values.nominal && (
              <p className="sueldo-liquido-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="sueldo-liquido-5">
            <label htmlFor="sueldo-liquido-hijos" className="sueldo-liquido-6">Hijos a cargo</label>
            <input
              id="sueldo-liquido-hijos"
              type="number"
              className="sueldo-liquido-7"
              value={values.hijos}
              onChange={(e) => handleChange("hijos", e.target.value)}
              placeholder="Ej. 0"
              min="0"
              aria-invalid={!values.hijos}
            />
            {!values.hijos && (
              <p className="sueldo-liquido-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="sueldo-liquido-5">
            <label htmlFor="sueldo-liquido-conyuge" className="sueldo-liquido-6">Cónyuge a cargo (FONASA)</label>
            <select
              id="sueldo-liquido-conyuge"
              className="sueldo-liquido-7"
              value={values.conyuge}
              onChange={(e) => handleChange("conyuge", e.target.value)}
              aria-invalid={!values.conyuge}
            >
                <option value="">Seleccione...</option>
                <option value="no">No</option>
                <option value="si">Sí (+2% FONASA)</option>
            </select>
            {!values.conyuge && (
              <p className="sueldo-liquido-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="sueldo-liquido-5">
            <label htmlFor="sueldo-liquido-solidaridad" className="sueldo-liquido-6">Fondo de Solidaridad (mensual $)</label>
            <input
              id="sueldo-liquido-solidaridad"
              type="number"
              className="sueldo-liquido-7"
              value={values.solidaridad}
              onChange={(e) => handleChange("solidaridad", e.target.value)}
              placeholder="Ej. 0"
              min="0"
              aria-invalid={!values.solidaridad}
            />
            {!values.solidaridad && (
              <p className="sueldo-liquido-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="sueldo-liquido-5">
            <label htmlFor="sueldo-liquido-cajaProf" className="sueldo-liquido-6">Caja profesional / Otras deducciones ($)</label>
            <input
              id="sueldo-liquido-cajaProf"
              type="number"
              className="sueldo-liquido-7"
              value={values.cajaProf}
              onChange={(e) => handleChange("cajaProf", e.target.value)}
              placeholder="Ej. 0"
              min="0"
              aria-invalid={!values.cajaProf}
            />
            {!values.cajaProf && (
              <p className="sueldo-liquido-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="sueldo-liquido-5">
            <label htmlFor="sueldo-liquido-tickets" className="sueldo-liquido-6">Tickets de alimentación ($)</label>
            <input
              id="sueldo-liquido-tickets"
              type="number"
              className="sueldo-liquido-7"
              value={values.tickets}
              onChange={(e) => handleChange("tickets", e.target.value)}
              placeholder="Ej. 0"
              min="0"
              aria-invalid={!values.tickets}
            />
            {!values.tickets && (
              <p className="sueldo-liquido-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="sueldo-liquido-5">
            <label htmlFor="sueldo-liquido-horasExtras" className="sueldo-liquido-6">Horas extras / Comisiones ($)</label>
            <input
              id="sueldo-liquido-horasExtras"
              type="number"
              className="sueldo-liquido-7"
              value={values.horasExtras}
              onChange={(e) => handleChange("horasExtras", e.target.value)}
              placeholder="Ej. 0"
              min="0"
              aria-invalid={!values.horasExtras}
            />
            {!values.horasExtras && (
              <p className="sueldo-liquido-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
        </div>

        {results && (
          <div className="sueldo-liquido-9" aria-live="polite">
            <div className="sueldo-liquido-10">
              <div className="sueldo-liquido-11">
                <div className="sueldo-liquido-12">{results.primaryLabel}</div>
                <div className="sueldo-liquido-13">{formatNum(results.primaryVal)}</div>
              </div>
              <div className="sueldo-liquido-11">
                <div className="sueldo-liquido-12">Total Bruto</div>
                <div className="sueldo-liquido-13">{formatNum(results.grossVal)}</div>
              </div>
              <div className="sueldo-liquido-11">
                <div className="sueldo-liquido-12">Total Deducciones</div>
                <div className="sueldo-liquido-13">{formatNum(results.totalDedVal)}</div>
              </div>
              <div className="sueldo-liquido-11">
                <div className="sueldo-liquido-12">Proyección Anual Neta</div>
                <div className="sueldo-liquido-13">{formatNum(results.annualNet)}</div>
              </div>
            </div>

            <table className="sueldo-liquido-14">
              <thead>
                <tr>
                  <th>Concepto</th>
                  <th>Importe</th>
                </tr>
              </thead>
              <tbody>
                {results.rows.map((row) => (
                  <tr key={row.concept}>
                    <td>{row.concept}</td>
                    <td>{formatNum(row.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="sueldo-liquido-15">
              <button type="button" className="sueldo-liquido-16" onClick={handleCopy}>
                Copiar resultado
              </button>
              <button type="button" className="sueldo-liquido-16" onClick={() => window.print()}>
                Imprimir
              </button>
              <button type="button" className="sueldo-liquido-16" onClick={handleReset}>
                Restablecer
              </button>
            </div>
          </div>
        )}
      </section>

      <article className="sueldo-liquido-17">
        <p>
          Nuestra herramienta de calculadora de sueldo líquido, calculadora de sueldo neto, calculadora de salario neto mensual, calculadora de nómina neta, calcula nomina neta te permite obtener resultados automáticos al instante sin pulsar ningún botón de cálculo. Diseñada específicamente para Uruguay, ofrece precisión profesional, desglose transparente de deducciones y una interfaz clara y accesible.
        </p>
        <p>
          Solo tienes que rellenar cada casilla para comprobar en tiempo real la evolución de tus ingresos, retenciones obligatorias y comparativa entre importe bruto y neto. Si algún campo queda vacío, aparecerá un aviso en rojo debajo del campo hasta completarlo.
        </p>

        <div className="sueldo-liquido-18">
          <svg width="100%" height="120" viewBox="0 0 600 120" role="img" aria-label="Ilustración gráfica de Calculadora de Sueldo Líquido (Uruguay)">
            <rect width="600" height="120" rx="10" fill="#fdfaf5" stroke="#d4a017" strokeWidth="2" />
            <rect x="40" y="30" width="140" height="60" rx="8" fill="#8b1e24" />
            <text x="110" y="65" fill="#ffffff" fontSize="14" fontWeight="bold" textAnchor="middle">Salario Bruto</text>
            <path d="M195 60 L225 60" stroke="#8b1e24" strokeWidth="3" />
            <rect x="240" y="30" width="140" height="60" rx="8" fill="#d4a017" />
            <text x="310" y="65" fill="#1f2937" fontSize="14" fontWeight="bold" textAnchor="middle">Deducciones</text>
            <path d="M395 60 L425 60" stroke="#8b1e24" strokeWidth="3" />
            <rect x="440" y="30" width="120" height="60" rx="8" fill="#047857" />
            <text x="500" y="65" fill="#ffffff" fontSize="14" fontWeight="bold" textAnchor="middle">Neto Final</text>
          </svg>
        </div>

        <h2>Cómo utilizar la Calculadora de Sueldo Líquido (Uruguay)</h2>
        <p>
          Para comenzar con tu cálculo de calculadora de sueldo líquido, introduce los valores solicitados en cada uno de los campos del formulario superior. La herramienta valida automáticamente cada entrada y muestra una alerta en rojo debajo de cualquier campo incompleto.
        </p>
        <p>
          En cuanto todos los datos estén completos, los resultados se actualizarán instantáneamente con el desglose detallado, comparativa mensual y anual, y botones para copiar, imprimir o restablecer los datos.
        </p>

        <h2>Características principales y ventajas competitivas</h2>
        <p>
          A diferencia de las calculadoras básicas, nuestra plataforma integra funciones avanzadas para cubrir todas las búsquedas relacionadas: calculadora de sueldo líquido, calculadora de sueldo neto, calculadora de salario neto mensual, calculadora de nómina neta, calcula nomina neta, calculo de sueldo liquido, calcular sueldo liquido, calcular salario neto, calcular neto de sueldo, calcular salario bruto a neto mensual, salario neto calcular, calculo salarial neto, cálculo nomina neta, bruto a liquido, sueldo liquido, neto salario, salario neto, calculadora nomina neto, calcular nomina, calcularnomina, calcular sueldo, calcularsueldo, calculadora de sueldo, simulador de sueldo, simulador de salarios, simulador de sueldo líquido, simulador de liquidacion de sueldo, simulador de liquidación de sueldos, liquidaciones de sueldo online gratis, liquidacion de sueldo, calcular liquidacion de sueldo, liquidaciones de prestaciones sociales, salario neto bruto, sueldo nomina.
        </p>
        <p>
          Todo el procesamiento ocurre en tu navegador en menos de un segundo, sin dependencias externas, garantizando máxima privacidad y velocidad de carga en cualquier dispositivo.
        </p>

        <h2>Ejemplos prácticos y casos de uso</h2>
        <p>
          Tanto empleados que evalúan una nueva oferta laboral como profesionales de recursos humanos que revisan nóminas pueden utilizar esta herramienta para simular escenarios reales y verificar retenciones y cotizaciones antes de firmar un contrato.
        </p>
        <p>
          Modificar parámetros como bonificaciones, horas extras o cargas familiares permite observar al instante el impacto directo en el ingreso líquido disponible.
        </p>

        <h2>Recomendaciones y buenas prácticas fiscales</h2>
        <p>
          Recuerda que las leyes laborales, tramos de impuestos y porcentajes de seguridad social pueden variar según el país, convenio colectivo o situación personal. Utiliza este simulador como referencia educativa y verifica siempre tu recibo oficial.
        </p>
        <p>
          Guardar o imprimir tu desglose te facilitará comparar distintas propuestas salariales a lo largo del año con total claridad.
        </p>
      </article>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>
          Estas calculadoras y herramientas también pueden ser útiles:
        </p>

        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/es/calculadora-de-sueldo-bruto-a-neto">
          Calculadora de Sueldo Bruto a Neto
        </a>
        <a href="/es/calculadora-de-nomina">
          Calculadora de Nómina
        </a>
        <a href="/es/calculadora-de-sueldo-empleados-de-comercio">
          Calculadora Empleados de Comercio
        </a>
        <a href="/es/calculadora-de-sueldo-docente-y-empleada-domestica">
          Calculadora Sueldo Docente y Doméstica
        </a>
        <a href="/es/calculadora-de-horas-trabajadas-y-extras">
          Calculadora de Horas Trabajadas
        </a>
        <a href="/es/calculadora-de-vacaciones">
          Calculadora de Vacaciones
        </a>
        <a href="/es/calculadora-de-prima-vacacional">
          Calculadora de Prima Vacacional
        </a>
        <a href="/es/calculadora-de-finiquito-y-liquidacion">
          Calculadora de Finiquito y Liquidación
        </a>
        <a href="/es/calculadora-de-aguinaldo-y-decimo-tercer-sueldo">
          Calculadora de Aguinaldo y SAC
        </a>
        <a href="/es/calculadora-de-salario-diario-integrado-e-irpf">
          Calculadora Salario Diario Integrado
        </a>
            `)
          }}
        />
      </div>

      <section className="sueldo-liquido-19" aria-label="Preguntas frecuentes">
        <h2>Preguntas frecuentes sobre Calculadora de Sueldo Líquido (Uruguay)</h2>
        {esSueldoLiquidoFaqs.map((item, idx) => (
          <div className="sueldo-liquido-20" key={idx}>
            <h3 className="sueldo-liquido-21">
              <button
                type="button"
                className="sueldo-liquido-22"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="sueldo-liquido-23">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
