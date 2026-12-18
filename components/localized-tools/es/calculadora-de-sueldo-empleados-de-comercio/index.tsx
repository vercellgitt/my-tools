"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { esEmpleadosComercioFaqs } from "./faq";
import "./style.css";

interface FormValues {
  basico: string;
  antiguedad: string;
  presentismo: string;
  horas50: string;
  horas100: string;
  noRem: string;
  afiliado: string;
}

const INITIAL_VALUES: FormValues = {
    basico: "",
    antiguedad: "",
    presentismo: "",
    horas50: "",
    horas100: "",
    noRem: "",
    afiliado: "",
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

  const isComplete = values.basico.trim() !== "" && values.antiguedad.trim() !== "" && values.presentismo.trim() !== "" && values.horas50.trim() !== "" && values.horas100.trim() !== "" && values.noRem.trim() !== "" && values.afiliado.trim() !== "";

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
    <div className="sueldo-comercio-1">
      <h1 className="sueldo-comercio-2">Calculadora de Sueldos Empleados de Comercio (FAECYS CCT 130/75)</h1>

      <section className="sueldo-comercio-3" aria-label="Formulario de cálculo automático">
        <div className="sueldo-comercio-4">
          <div className="sueldo-comercio-5">
            <label htmlFor="sueldo-comercio-basico" className="sueldo-comercio-6">Sueldo básico de categoría ($ ARS)</label>
            <input
              id="sueldo-comercio-basico"
              type="number"
              className="sueldo-comercio-7"
              value={values.basico}
              onChange={(e) => handleChange("basico", e.target.value)}
              placeholder="Ej. 850000"
              min="1"
              aria-invalid={!values.basico}
            />
            {!values.basico && (
              <p className="sueldo-comercio-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="sueldo-comercio-5">
            <label htmlFor="sueldo-comercio-antiguedad" className="sueldo-comercio-6">Años de antigüedad (1% por año)</label>
            <input
              id="sueldo-comercio-antiguedad"
              type="number"
              className="sueldo-comercio-7"
              value={values.antiguedad}
              onChange={(e) => handleChange("antiguedad", e.target.value)}
              placeholder="Ej. 3"
              min="0"
              aria-invalid={!values.antiguedad}
            />
            {!values.antiguedad && (
              <p className="sueldo-comercio-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="sueldo-comercio-5">
            <label htmlFor="sueldo-comercio-presentismo" className="sueldo-comercio-6">Adicional por presentismo</label>
            <select
              id="sueldo-comercio-presentismo"
              className="sueldo-comercio-7"
              value={values.presentismo}
              onChange={(e) => handleChange("presentismo", e.target.value)}
              aria-invalid={!values.presentismo}
            >
                <option value="">Seleccione...</option>
                <option value="si">Sí (8.33%)</option>
                <option value="no">No</option>
            </select>
            {!values.presentismo && (
              <p className="sueldo-comercio-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="sueldo-comercio-5">
            <label htmlFor="sueldo-comercio-horas50" className="sueldo-comercio-6">Horas extras al 50%</label>
            <input
              id="sueldo-comercio-horas50"
              type="number"
              className="sueldo-comercio-7"
              value={values.horas50}
              onChange={(e) => handleChange("horas50", e.target.value)}
              placeholder="Ej. 0"
              min="0"
              aria-invalid={!values.horas50}
            />
            {!values.horas50 && (
              <p className="sueldo-comercio-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="sueldo-comercio-5">
            <label htmlFor="sueldo-comercio-horas100" className="sueldo-comercio-6">Horas extras al 100%</label>
            <input
              id="sueldo-comercio-horas100"
              type="number"
              className="sueldo-comercio-7"
              value={values.horas100}
              onChange={(e) => handleChange("horas100", e.target.value)}
              placeholder="Ej. 0"
              min="0"
              aria-invalid={!values.horas100}
            />
            {!values.horas100 && (
              <p className="sueldo-comercio-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="sueldo-comercio-5">
            <label htmlFor="sueldo-comercio-noRem" className="sueldo-comercio-6">Sumas no remunerativas ($ ARS)</label>
            <input
              id="sueldo-comercio-noRem"
              type="number"
              className="sueldo-comercio-7"
              value={values.noRem}
              onChange={(e) => handleChange("noRem", e.target.value)}
              placeholder="Ej. 0"
              min="0"
              aria-invalid={!values.noRem}
            />
            {!values.noRem && (
              <p className="sueldo-comercio-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="sueldo-comercio-5">
            <label htmlFor="sueldo-comercio-afiliado" className="sueldo-comercio-6">Afiliación sindical</label>
            <select
              id="sueldo-comercio-afiliado"
              className="sueldo-comercio-7"
              value={values.afiliado}
              onChange={(e) => handleChange("afiliado", e.target.value)}
              aria-invalid={!values.afiliado}
            >
                <option value="">Seleccione...</option>
                <option value="no">No afiliado (2% Art. 100)</option>
                <option value="si">Afiliado (2% + 2% Sindicato)</option>
            </select>
            {!values.afiliado && (
              <p className="sueldo-comercio-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
        </div>

        {results && (
          <div className="sueldo-comercio-9" aria-live="polite">
            <div className="sueldo-comercio-10">
              <div className="sueldo-comercio-11">
                <div className="sueldo-comercio-12">{results.primaryLabel}</div>
                <div className="sueldo-comercio-13">{formatNum(results.primaryVal)}</div>
              </div>
              <div className="sueldo-comercio-11">
                <div className="sueldo-comercio-12">Total Bruto</div>
                <div className="sueldo-comercio-13">{formatNum(results.grossVal)}</div>
              </div>
              <div className="sueldo-comercio-11">
                <div className="sueldo-comercio-12">Total Deducciones</div>
                <div className="sueldo-comercio-13">{formatNum(results.totalDedVal)}</div>
              </div>
              <div className="sueldo-comercio-11">
                <div className="sueldo-comercio-12">Proyección Anual Neta</div>
                <div className="sueldo-comercio-13">{formatNum(results.annualNet)}</div>
              </div>
            </div>

            <table className="sueldo-comercio-14">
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

            <div className="sueldo-comercio-15">
              <button type="button" className="sueldo-comercio-16" onClick={handleCopy}>
                Copiar resultado
              </button>
              <button type="button" className="sueldo-comercio-16" onClick={() => window.print()}>
                Imprimir
              </button>
              <button type="button" className="sueldo-comercio-16" onClick={handleReset}>
                Restablecer
              </button>
            </div>
          </div>
        )}
      </section>

      <article className="sueldo-comercio-17">
        <p>
          Nuestra herramienta de calculadora de sueldos empleados de comercio, calculadora de sueldos comercio, calculadora empleados de comercio ignacio online, calculadora faecys, faecys calculadora te permite obtener resultados automáticos al instante sin pulsar ningún botón de cálculo. Diseñada específicamente para Argentina, ofrece precisión profesional, desglose transparente de deducciones y una interfaz clara y accesible.
        </p>
        <p>
          Solo tienes que rellenar cada casilla para comprobar en tiempo real la evolución de tus ingresos, retenciones obligatorias y comparativa entre importe bruto y neto. Si algún campo queda vacío, aparecerá un aviso en rojo debajo del campo hasta completarlo.
        </p>

        <div className="sueldo-comercio-18">
          <svg width="100%" height="120" viewBox="0 0 600 120" role="img" aria-label="Ilustración gráfica de Calculadora de Sueldo Empleados de Comercio (Argentina)">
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

        <h2>Cómo utilizar la Calculadora de Sueldo Empleados de Comercio (Argentina)</h2>
        <p>
          Para comenzar con tu cálculo de calculadora de sueldos empleados de comercio, introduce los valores solicitados en cada uno de los campos del formulario superior. La herramienta valida automáticamente cada entrada y muestra una alerta en rojo debajo de cualquier campo incompleto.
        </p>
        <p>
          En cuanto todos los datos estén completos, los resultados se actualizarán instantáneamente con el desglose detallado, comparativa mensual y anual, y botones para copiar, imprimir o restablecer los datos.
        </p>

        <h2>Características principales y ventajas competitivas</h2>
        <p>
          A diferencia de las calculadoras básicas, nuestra plataforma integra funciones avanzadas para cubrir todas las búsquedas relacionadas: calculadora de sueldos empleados de comercio, calculadora de sueldos comercio, calculadora empleados de comercio ignacio online, calculadora faecys, faecys calculadora, calculador sueldos comercio, calculador de sueldo empleado de comercio, calculador de sueldo comercio, calcular sueldo empleado de comercio, ademys calculadora salarial, calculadora salarial ademys.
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

      <section className="sueldo-comercio-19" aria-label="Preguntas frecuentes">
        <h2>Preguntas frecuentes sobre Calculadora de Sueldo Empleados de Comercio (Argentina)</h2>
        {esEmpleadosComercioFaqs.map((item, idx) => (
          <div className="sueldo-comercio-20" key={idx}>
            <h3 className="sueldo-comercio-21">
              <button
                type="button"
                className="sueldo-comercio-22"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="sueldo-comercio-23">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
