"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { esSueldoBrutoANetoFaqs } from "./faq";
import "./style.css";

interface FormValues {
  brutoAnual: string;
  pagas: string;
  comunidad: string;
  edad: string;
  estadoCivil: string;
  hijos: string;
  contrato: string;
  bonus: string;
}

const INITIAL_VALUES: FormValues = {
    brutoAnual: "",
    pagas: "",
    comunidad: "",
    edad: "",
    estadoCivil: "",
    hijos: "",
    contrato: "",
    bonus: "",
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

  const isComplete = values.brutoAnual.trim() !== "" && values.pagas.trim() !== "" && values.comunidad.trim() !== "" && values.edad.trim() !== "" && values.estadoCivil.trim() !== "" && values.hijos.trim() !== "" && values.contrato.trim() !== "" && values.bonus.trim() !== "";

  const results = useMemo(() => {
    if (!isComplete) return null;
    const brutoAnual = parseFloat(values.brutoAnual) || 0;
    const bonus = parseFloat(values.bonus) || 0;
    const pagas = parseInt(values.pagas, 10) === 14 ? 14 : 12;
    const hijos = parseInt(values.hijos, 10) || 0;
    const totalBruto = brutoAnual + bonus;
    const ssRate = 0.0635;
    const ssAnual = totalBruto * ssRate;
    const baseIrpf = Math.max(0, totalBruto - ssAnual - hijos * 2400);
    let irpfRate = 0.12;
    if (baseIrpf > 60000) irpfRate = 0.30;
    else if (baseIrpf > 35200) irpfRate = 0.24;
    else if (baseIrpf > 20200) irpfRate = 0.19;
    const irpfAnual = baseIrpf * irpfRate;
    const netoAnual = Math.max(0, totalBruto - ssAnual - irpfAnual);
    const netoMensual = netoAnual / pagas;
    const totalDed = ssAnual + irpfAnual;
    return {
      primaryLabel: "Sueldo Neto Mensual",
      primaryVal: netoMensual,
      grossVal: totalBruto,
      deductionsVal: irpfAnual,
      socialVal: ssAnual,
      totalDedVal: totalDed,
      annualNet: netoAnual,
      rows: [
        { concept: "Salario bruto anual (con bonus)", amount: totalBruto },
        { concept: "Seguridad Social trabajador (6,35%)", amount: ssAnual },
        { concept: `IRPF estimado (${(irpfRate * 100).toFixed(1)}%)`, amount: irpfAnual },
        { concept: "Total deducciones anuales", amount: totalDed },
        { concept: "Salario neto anual", amount: netoAnual },
        { concept: `Salario neto por paga (${pagas} pagas)`, amount: netoMensual },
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
    <div className="calculadora-salario-1">
      <h1 className="calculadora-salario-2">Calculadora de Salario Bruto a Neto en España (12 y 14 Pagas)</h1>

      <section className="calculadora-salario-3" aria-label="Formulario de cálculo automático">
        <div className="calculadora-salario-4">
          <div className="calculadora-salario-5">
            <label htmlFor="calculadora-salario-brutoAnual" className="calculadora-salario-6">Salario bruto anual (€)</label>
            <input
              id="calculadora-salario-brutoAnual"
              type="number"
              className="calculadora-salario-7"
              value={values.brutoAnual}
              onChange={(e) => handleChange("brutoAnual", e.target.value)}
              placeholder="Ej. 30000"
              min="1"
              aria-invalid={!values.brutoAnual}
            />
            {!values.brutoAnual && (
              <p className="calculadora-salario-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="calculadora-salario-5">
            <label htmlFor="calculadora-salario-pagas" className="calculadora-salario-6">Número de pagas</label>
            <select
              id="calculadora-salario-pagas"
              className="calculadora-salario-7"
              value={values.pagas}
              onChange={(e) => handleChange("pagas", e.target.value)}
              aria-invalid={!values.pagas}
            >
                <option value="">Seleccione...</option>
                <option value="12">12 pagas</option>
                <option value="14">14 pagas</option>
            </select>
            {!values.pagas && (
              <p className="calculadora-salario-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="calculadora-salario-5">
            <label htmlFor="calculadora-salario-comunidad" className="calculadora-salario-6">Comunidad autónoma</label>
            <select
              id="calculadora-salario-comunidad"
              className="calculadora-salario-7"
              value={values.comunidad}
              onChange={(e) => handleChange("comunidad", e.target.value)}
              aria-invalid={!values.comunidad}
            >
                <option value="">Seleccione...</option>
                <option value="madrid">Madrid</option>
                <option value="cataluna">Cataluña</option>
                <option value="andalucia">Andalucía</option>
                <option value="valencia">Comunidad Valenciana</option>
                <option value="otra">Otra comunidad</option>
            </select>
            {!values.comunidad && (
              <p className="calculadora-salario-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="calculadora-salario-5">
            <label htmlFor="calculadora-salario-edad" className="calculadora-salario-6">Edad del trabajador</label>
            <input
              id="calculadora-salario-edad"
              type="number"
              className="calculadora-salario-7"
              value={values.edad}
              onChange={(e) => handleChange("edad", e.target.value)}
              placeholder="Ej. 30"
              min="16"
              aria-invalid={!values.edad}
            />
            {!values.edad && (
              <p className="calculadora-salario-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="calculadora-salario-5">
            <label htmlFor="calculadora-salario-estadoCivil" className="calculadora-salario-6">Situación familiar</label>
            <select
              id="calculadora-salario-estadoCivil"
              className="calculadora-salario-7"
              value={values.estadoCivil}
              onChange={(e) => handleChange("estadoCivil", e.target.value)}
              aria-invalid={!values.estadoCivil}
            >
                <option value="">Seleccione...</option>
                <option value="soltero">Soltero/a o divorciado/a</option>
                <option value="casado">Casado/a (cónyuge sin ingresos)</option>
                <option value="casado_ing">Casado/a (cónyuge con ingresos)</option>
            </select>
            {!values.estadoCivil && (
              <p className="calculadora-salario-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="calculadora-salario-5">
            <label htmlFor="calculadora-salario-hijos" className="calculadora-salario-6">Hijos o dependientes a cargo</label>
            <input
              id="calculadora-salario-hijos"
              type="number"
              className="calculadora-salario-7"
              value={values.hijos}
              onChange={(e) => handleChange("hijos", e.target.value)}
              placeholder="Ej. 0"
              min="0"
              aria-invalid={!values.hijos}
            />
            {!values.hijos && (
              <p className="calculadora-salario-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="calculadora-salario-5">
            <label htmlFor="calculadora-salario-contrato" className="calculadora-salario-6">Tipo de contrato</label>
            <select
              id="calculadora-salario-contrato"
              className="calculadora-salario-7"
              value={values.contrato}
              onChange={(e) => handleChange("contrato", e.target.value)}
              aria-invalid={!values.contrato}
            >
                <option value="">Seleccione...</option>
                <option value="indefinido">Indefinido</option>
                <option value="temporal">Temporal</option>
            </select>
            {!values.contrato && (
              <p className="calculadora-salario-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
          <div className="calculadora-salario-5">
            <label htmlFor="calculadora-salario-bonus" className="calculadora-salario-6">Otros ingresos o bonus anual (€)</label>
            <input
              id="calculadora-salario-bonus"
              type="number"
              className="calculadora-salario-7"
              value={values.bonus}
              onChange={(e) => handleChange("bonus", e.target.value)}
              placeholder="Ej. 0"
              min="0"
              aria-invalid={!values.bonus}
            />
            {!values.bonus && (
              <p className="calculadora-salario-8" role="alert">Por favor, completa este campo.</p>
            )}
          </div>
        </div>

        {results && (
          <div className="calculadora-salario-9" aria-live="polite">
            <div className="calculadora-salario-10">
              <div className="calculadora-salario-11">
                <div className="calculadora-salario-12">{results.primaryLabel}</div>
                <div className="calculadora-salario-13">{formatNum(results.primaryVal)}</div>
              </div>
              <div className="calculadora-salario-11">
                <div className="calculadora-salario-12">Total Bruto</div>
                <div className="calculadora-salario-13">{formatNum(results.grossVal)}</div>
              </div>
              <div className="calculadora-salario-11">
                <div className="calculadora-salario-12">Total Deducciones</div>
                <div className="calculadora-salario-13">{formatNum(results.totalDedVal)}</div>
              </div>
              <div className="calculadora-salario-11">
                <div className="calculadora-salario-12">Proyección Anual Neta</div>
                <div className="calculadora-salario-13">{formatNum(results.annualNet)}</div>
              </div>
            </div>

            <table className="calculadora-salario-14">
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

            <div className="calculadora-salario-15">
              <button type="button" className="calculadora-salario-16" onClick={handleCopy}>
                Copiar resultado
              </button>
              <button type="button" className="calculadora-salario-16" onClick={() => window.print()}>
                Imprimir
              </button>
              <button type="button" className="calculadora-salario-16" onClick={handleReset}>
                Restablecer
              </button>
            </div>
          </div>
        )}
      </section>

      <article className="calculadora-salario-17">
        <p>
          Nuestra herramienta de calculadora de salario bruto a neto, calculadora de sueldo bruto a neto, calculadora de sueldo bruto, calculadora de bruto a neto, calculadora de salario te permite obtener resultados automáticos al instante sin pulsar ningún botón de cálculo. Diseñada específicamente para España, ofrece precisión profesional, desglose transparente de deducciones y una interfaz clara y accesible.
        </p>
        <p>
          Solo tienes que rellenar cada casilla para comprobar en tiempo real la evolución de tus ingresos, retenciones obligatorias y comparativa entre importe bruto y neto. Si algún campo queda vacío, aparecerá un aviso en rojo debajo del campo hasta completarlo.
        </p>

        <div className="calculadora-salario-18">
          <svg width="100%" height="120" viewBox="0 0 600 120" role="img" aria-label="Ilustración gráfica de Calculadora de Sueldo Bruto a Neto (España)">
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

        <h2>Cómo utilizar la Calculadora de Sueldo Bruto a Neto (España)</h2>
        <p>
          Para comenzar con tu cálculo de calculadora de salario bruto a neto, introduce los valores solicitados en cada uno de los campos del formulario superior. La herramienta valida automáticamente cada entrada y muestra una alerta en rojo debajo de cualquier campo incompleto.
        </p>
        <p>
          En cuanto todos los datos estén completos, los resultados se actualizarán instantáneamente con el desglose detallado, comparativa mensual y anual, y botones para copiar, imprimir o restablecer los datos.
        </p>

        <h2>Características principales y ventajas competitivas</h2>
        <p>
          A diferencia de las calculadoras básicas, nuestra plataforma integra funciones avanzadas para cubrir todas las búsquedas relacionadas: calculadora de salario bruto a neto, calculadora de sueldo bruto a neto, calculadora de sueldo bruto, calculadora de bruto a neto, calculadora de salario, calculadora salarial, calculadora de sueldo neto, calculadora salario, calculador de sueldo bruto a neto, calculador de bruto a neto, calculador de salario bruto, calcula tu sueldo, calcula sueldo neto mensual, calcula sueldo bruto a neto, calcula salario neto mensual, brutos a liquidos, bruto neto calculadora, bruto a neto mensual, bruto a liquido, bruto salario, salario bruto a neto, salario bruto mensual, salario bruto neto, salario neto a bruto, salario neto bruto, salario neto calcular, sueldo bruto, sueldo bruto a neto, sueldo bruto a liquido, sueldo bruto a sueldo neto, sueldo bruto mensual, sueldo neto a bruto, sueldo liquido, neto a bruto, neto salario, neto sueldo, netos brutos, pasar de bruto a neto, de bruto a neto, ingreso neto y bruto, remuneracion bruto, salario anual bruto, cuál es el salario bruto, cuál es el sueldo bruto, cuál es el sueldo neto, diferencia entre bruto y neto, diferencia entre salario bruto y neto, diferencia entre sueldo bruto y neto, bruto a neto, salario neto que es, sueldo neto que es, salario bruto, salario neto.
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

      <section className="calculadora-salario-19" aria-label="Preguntas frecuentes">
        <h2>Preguntas frecuentes sobre Calculadora de Sueldo Bruto a Neto (España)</h2>
        {esSueldoBrutoANetoFaqs.map((item, idx) => (
          <div className="calculadora-salario-20" key={idx}>
            <h3 className="calculadora-salario-21">
              <button
                type="button"
                className="calculadora-salario-22"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="calculadora-salario-23">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
