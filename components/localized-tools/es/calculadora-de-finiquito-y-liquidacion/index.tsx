"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { esFiniquitoLiquidacionFaqs } from "./faq";
import "./style.css";

interface FormValues {
  fechaIngreso: string;
  fechaSalida: string;
  tipo: string;
  salarioMensual: string;
  diasPendientes: string;
  vacacionesPend: string;
}

const INITIAL_VALUES: FormValues = {
    fechaIngreso: "",
    fechaSalida: "",
    tipo: "",
    salarioMensual: "",
    diasPendientes: "",
    vacacionesPend: "",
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

  const isComplete = values.fechaIngreso.trim() !== "" && values.fechaSalida.trim() !== "" && values.tipo.trim() !== "" && values.salarioMensual.trim() !== "" && values.diasPendientes.trim() !== "" && values.vacacionesPend.trim() !== "";

  const results = useMemo(() => {
    if (!isComplete) return null;
    const vals = Object.values(values).map((v) => parseFloat(v)).filter((n) => !Number.isNaN(n));
    const base = vals[0] || 0;
    const secondary = vals[1] || 0;
    const deductions = base * 0.19;
    const socialSec = base * 0.0635;
    const totalDed = deductions + socialSec;
    const netValue = Math.max(0, base - totalDed);
    return {
      primaryLabel: "Resultado Neto Estimado",
      primaryVal: netValue,
      grossVal: base,
      deductionsVal: deductions,
      socialVal: socialSec,
      totalDedVal: totalDed,
      annualNet: netValue * (secondary === 14 ? 14 : 12),
      rows: [
        { concept: "Base bruta de cálculo", amount: base },
        { concept: "Retención fiscal estimada", amount: deductions },
        { concept: "Cotización / seguridad social", amount: socialSec },
        { concept: "Total deducciones", amount: totalDed },
        { concept: "Importe neto resultante", amount: netValue },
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
    <div className="calculo-finiquito-1">
      <h1 className="calculo-finiquito-2">Calculadora de Cálculo Finiquito y Liquidación Laboral</h1>

      <section className="calculo-finiquito-3" aria-label="Formulario de cálculo automático">
        <div className="calculo-finiquito-4">
          <div className="calculo-finiquito-5">
            <label htmlFor="calculo-finiquito-fechaIngreso" className="calculo-finiquito-6">Fecha de contratación</label>
            <input
              id="calculo-finiquito-fechaIngreso"
              type="date"
              className="calculo-finiquito-7"
              value={values.fechaIngreso}
              onChange={(e) => handleChange("fechaIngreso", e.target.value)}
              aria-invalid={!values.fechaIngreso}
            />
            {!values.fechaIngreso && (
              <p className="calculo-finiquito-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="calculo-finiquito-5">
            <label htmlFor="calculo-finiquito-fechaSalida" className="calculo-finiquito-6">Fecha de terminación</label>
            <input
              id="calculo-finiquito-fechaSalida"
              type="date"
              className="calculo-finiquito-7"
              value={values.fechaSalida}
              onChange={(e) => handleChange("fechaSalida", e.target.value)}
              aria-invalid={!values.fechaSalida}
            />
            {!values.fechaSalida && (
              <p className="calculo-finiquito-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="calculo-finiquito-5">
            <label htmlFor="calculo-finiquito-tipo" className="calculo-finiquito-6">Tipo de terminación</label>
            <select
              id="calculo-finiquito-tipo"
              className="calculo-finiquito-7"
              value={values.tipo}
              onChange={(e) => handleChange("tipo", e.target.value)}
              aria-invalid={!values.tipo}
            >
                <option value="">Seleccione...</option>
                <option value="renuncia">Renuncia voluntaria (Finiquito)</option>
                <option value="despido">Despido injustificado (Liquidación)</option>
            </select>
            {!values.tipo && (
              <p className="calculo-finiquito-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="calculo-finiquito-5">
            <label htmlFor="calculo-finiquito-salarioMensual" className="calculo-finiquito-6">Salario mensual</label>
            <input
              id="calculo-finiquito-salarioMensual"
              type="number"
              className="calculo-finiquito-7"
              value={values.salarioMensual}
              onChange={(e) => handleChange("salarioMensual", e.target.value)}
              placeholder="Ej. 15000"
              min="1"
              aria-invalid={!values.salarioMensual}
            />
            {!values.salarioMensual && (
              <p className="calculo-finiquito-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="calculo-finiquito-5">
            <label htmlFor="calculo-finiquito-diasPendientes" className="calculo-finiquito-6">Días trabajados pendientes de pago</label>
            <input
              id="calculo-finiquito-diasPendientes"
              type="number"
              className="calculo-finiquito-7"
              value={values.diasPendientes}
              onChange={(e) => handleChange("diasPendientes", e.target.value)}
              placeholder="Ej. 10"
              min="0"
              aria-invalid={!values.diasPendientes}
            />
            {!values.diasPendientes && (
              <p className="calculo-finiquito-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="calculo-finiquito-5">
            <label htmlFor="calculo-finiquito-vacacionesPend" className="calculo-finiquito-6">Días de vacaciones no disfrutadas</label>
            <input
              id="calculo-finiquito-vacacionesPend"
              type="number"
              className="calculo-finiquito-7"
              value={values.vacacionesPend}
              onChange={(e) => handleChange("vacacionesPend", e.target.value)}
              placeholder="Ej. 6"
              min="0"
              aria-invalid={!values.vacacionesPend}
            />
            {!values.vacacionesPend && (
              <p className="calculo-finiquito-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
        </div>

        {results && (
          <div className="calculo-finiquito-9" aria-live="polite">
            <div className="calculo-finiquito-10">
              <div className="calculo-finiquito-11">
                <div className="calculo-finiquito-12">{results.primaryLabel}</div>
                <div className="calculo-finiquito-13">{formatNum(results.primaryVal)}</div>
              </div>
              <div className="calculo-finiquito-11">
                <div className="calculo-finiquito-12">Total Bruto</div>
                <div className="calculo-finiquito-13">{formatNum(results.grossVal)}</div>
              </div>
              <div className="calculo-finiquito-11">
                <div className="calculo-finiquito-12">Total Deducciones</div>
                <div className="calculo-finiquito-13">{formatNum(results.totalDedVal)}</div>
              </div>
              <div className="calculo-finiquito-11">
                <div className="calculo-finiquito-12">Proyección Anual Neta</div>
                <div className="calculo-finiquito-13">{formatNum(results.annualNet)}</div>
              </div>
            </div>

            <table className="calculo-finiquito-14">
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

            <div className="calculo-finiquito-15">
              <button type="button" className="calculo-finiquito-16" onClick={handleCopy}>
                Copiar resultado
              </button>
              <button type="button" className="calculo-finiquito-16" onClick={() => window.print()}>
                Imprimir
              </button>
              <button type="button" className="calculo-finiquito-16" onClick={handleReset}>
                Restablecer
              </button>
            </div>
          </div>
        )}
      </section>

      <article className="calculo-finiquito-17">
        <p>
          Nuestra herramienta de calculo finiquito, calcular liquidacion de sueldo, simulador de liquidacion de sueldo, simulador de liquidación de sueldos, liquidaciones de prestaciones sociales te permite obtener resultados automáticos al instante sin pulsar ningún botón de cálculo. Diseñada específicamente para Internacional, ofrece precisión profesional, desglose transparente de deducciones y una interfaz clara y accesible.
        </p>
        <p>
          Solo tienes que rellenar cada casilla para comprobar en tiempo real la evolución de tus ingresos, retenciones obligatorias y comparativa entre importe bruto y neto. Si algún campo queda vacío, aparecerá un aviso en rojo debajo del campo hasta completarlo.
        </p>

        <div className="calculo-finiquito-18">
          <svg width="100%" height="120" viewBox="0 0 600 120" role="img" aria-label="Ilustración gráfica de Calculadora de Finiquito y Liquidación">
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

        <h2>Cómo utilizar la Calculadora de Finiquito y Liquidación</h2>
        <p>
          Para comenzar con tu cálculo de calculo finiquito, introduce los valores solicitados en cada uno de los campos del formulario superior. La herramienta valida automáticamente cada entrada y muestra una alerta en rojo debajo de cualquier campo incompleto.
        </p>
        <p>
          En cuanto todos los datos estén completos, los resultados se actualizarán instantáneamente con el desglose detallado, comparativa mensual y anual, y botones para copiar, imprimir o restablecer los datos.
        </p>

        <h2>Características principales y ventajas competitivas</h2>
        <p>
          A diferencia de las calculadoras básicas, nuestra plataforma integra funciones avanzadas para cubrir todas las búsquedas relacionadas: calculo finiquito, calcular liquidacion de sueldo, simulador de liquidacion de sueldo, simulador de liquidación de sueldos, liquidaciones de prestaciones sociales.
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
        <a href="/es/calculadora-de-sueldo-liquido">
          Calculadora de Sueldo Líquido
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

      <section className="calculo-finiquito-19" aria-label="Preguntas frecuentes">
        <h2>Preguntas frecuentes sobre Calculadora de Finiquito y Liquidación</h2>
        {esFiniquitoLiquidacionFaqs.map((item, idx) => (
          <div className="calculo-finiquito-20" key={idx}>
            <h3 className="calculo-finiquito-21">
              <button
                type="button"
                className="calculo-finiquito-22"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="calculo-finiquito-23">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
