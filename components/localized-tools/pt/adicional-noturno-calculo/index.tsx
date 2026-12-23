"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { ptAdicionalNoturnoCalculoFaqs } from "./faq";
import "./style.css";

function fmtBRL(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function calcINSS(gross: number): number {
  if (gross <= 1518.0) return gross * 0.075;
  if (gross <= 2793.88) return gross * 0.09 - 22.77;
  if (gross <= 4190.83) return gross * 0.12 - 106.59;
  if (gross <= 8157.41) return gross * 0.14 - 190.4;
  return 951.62;
}

function calcIRRF(base: number): number {
  if (base <= 2259.2) return 0;
  if (base <= 2826.65) return base * 0.075 - 169.44;
  if (base <= 3751.05) return base * 0.15 - 381.44;
  if (base <= 4664.68) return base * 0.225 - 662.77;
  return base * 0.275 - 896.0;
}

export default function ToolComponent() {
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const [salary, setSalary] = useState("");
  const [monthlyHours, setMonthlyHours] = useState("");
  const [nightHours, setNightHours] = useState("");
  const [rateType, setRateType] = useState("20");

  const salN = parseFloat(salary.replace(",", "."));
  const hrsN = parseFloat(monthlyHours.replace(",", "."));
  const nightN = parseFloat(nightHours.replace(",", "."));
  const rateN = parseFloat(rateType) / 100;

  const salErr = !salary.trim() || isNaN(salN) || salN <= 0 ? "Por favor, preencha seu input corretamente." : "";
  const hrsErr = !monthlyHours.trim() || isNaN(hrsN) || hrsN <= 0 ? "Por favor, preencha seu input corretamente." : "";
  const nightErr = !nightHours.trim() || isNaN(nightN) || nightN <= 0 ? "Por favor, preencha seu input corretamente." : "";
  const isValid = !salErr && !hrsErr && !nightErr;

  const reducedHours = isValid ? nightN * (60 / 52.5) : 0;
  const hourValue = isValid ? salN / hrsN : 0;
  const nightBonus = isValid ? reducedHours * hourValue * rateN : 0;
  const gross = isValid ? salN + nightBonus : 0;
  const inss = isValid ? calcINSS(gross) : 0;
  const net = isValid ? gross - inss : 0;

  const handleReset = () => { setSalary(""); setMonthlyHours(""); setNightHours(""); setRateType("20"); setCopied(false); };
  const summaryText = isValid ? `Hora Ficta: ${reducedHours.toFixed(2)}h | Adicional Noturno: ${fmtBRL(nightBonus)} | Bruto: ${fmtBRL(gross)} | Líquido: ${fmtBRL(net)}` : "";


  const handleCopy = () => {
    if (!summaryText) return;
    navigator.clipboard?.writeText(summaryText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") window.print();
  };

  return (
    <div className="adicional-noturno-calculo-1">
      <h1 className="adicional-noturno-calculo-2">Adicional Noturno Cálculo – Hora Noturna Reduzida CLT</h1>

      <section className="adicional-noturno-calculo-3" aria-label="Adicional Noturno Cálculo CLT">

        <div className="adicional-noturno-calculo-4">
          <div className="adicional-noturno-calculo-5">
            <label htmlFor="adicional-noturno-calculo-sal" className="adicional-noturno-calculo-6">Salário Base Mensal (R$)</label>
            <input id="adicional-noturno-calculo-sal" type="number" inputMode="decimal" className="adicional-noturno-calculo-7" value={salary} onChange={(e) => setSalary(e.target.value)} placeholder="Ex.: 2800" aria-invalid={Boolean(salErr)} />
            {salErr && <p className="adicional-noturno-calculo-8" role="alert">{salErr}</p>}
          </div>
          <div className="adicional-noturno-calculo-5">
            <label htmlFor="adicional-noturno-calculo-hrs" className="adicional-noturno-calculo-6">Carga Horária Mensal (horas)</label>
            <input id="adicional-noturno-calculo-hrs" type="number" inputMode="decimal" className="adicional-noturno-calculo-7" value={monthlyHours} onChange={(e) => setMonthlyHours(e.target.value)} placeholder="Ex.: 220" aria-invalid={Boolean(hrsErr)} />
            {hrsErr && <p className="adicional-noturno-calculo-8" role="alert">{hrsErr}</p>}
          </div>
          <div className="adicional-noturno-calculo-5">
            <label htmlFor="adicional-noturno-calculo-night" className="adicional-noturno-calculo-6">Horas Noturnas Trabalhadas (22h–05h)</label>
            <input id="adicional-noturno-calculo-night" type="number" inputMode="decimal" className="adicional-noturno-calculo-7" value={nightHours} onChange={(e) => setNightHours(e.target.value)} placeholder="Ex.: 40" aria-invalid={Boolean(nightErr)} />
            {nightErr && <p className="adicional-noturno-calculo-8" role="alert">{nightErr}</p>}
          </div>
          <div className="adicional-noturno-calculo-5">
            <label htmlFor="adicional-noturno-calculo-rate" className="adicional-noturno-calculo-6">Tipo de Adicional CLT</label>
            <select id="adicional-noturno-calculo-rate" className="adicional-noturno-calculo-7" value={rateType} onChange={(e) => setRateType(e.target.value)}>
              <option value="20">Urbano (20%)</option>
              <option value="25">Rural (25%)</option>
            </select>
          </div>
        </div>


        {isValid && (
          <div className="adicional-noturno-calculo-11" aria-live="polite">
            <p className="adicional-noturno-calculo-12">Resultado Calculado Automaticamente</p>
            <div className="adicional-noturno-calculo-13">

            <div className="adicional-noturno-calculo-14"><span className="adicional-noturno-calculo-15">Horas Noturnas Reduzidas (52m30s)</span><span className="adicional-noturno-calculo-16">{reducedHours.toFixed(2)}h</span></div>
            <div className="adicional-noturno-calculo-14"><span className="adicional-noturno-calculo-15">Valor do Adicional Noturno</span><span className="adicional-noturno-calculo-16">{fmtBRL(nightBonus)}</span></div>
            <div className="adicional-noturno-calculo-14"><span className="adicional-noturno-calculo-15">Salário Bruto Total</span><span className="adicional-noturno-calculo-16">{fmtBRL(gross)}</span></div>
            <div className="adicional-noturno-calculo-14"><span className="adicional-noturno-calculo-15">INSS Estimado</span><span className="adicional-noturno-calculo-16">{fmtBRL(inss)}</span></div>
            <div className="adicional-noturno-calculo-14"><span className="adicional-noturno-calculo-15">Salário Líquido Estimado</span><span className="adicional-noturno-calculo-16">{fmtBRL(net)}</span></div>

            </div>
            <div className="adicional-noturno-calculo-17">
              <button type="button" className="adicional-noturno-calculo-18" onClick={handleCopy}>
                {copied ? "Copiado!" : "Copiar Resultado"}
              </button>
              <button type="button" className="adicional-noturno-calculo-19" onClick={handlePrint}>
                Imprimir
              </button>
              <button type="button" className="adicional-noturno-calculo-19" onClick={handleReset}>
                Limpar
              </button>
            </div>
          </div>
        )}
      </section>

      <article className="adicional-noturno-calculo-20">
        <p>
          A ferramenta <strong>Adicional Noturno Cálculo CLT</strong> foi desenvolvida para oferecer precisão imediata, rapidez e facilidade para quem precisa consultar valores trabalhistas com base na CLT. Se você busca adicional noturno cálculo, adicional noturno calculo, calcular o adicional noturno, como calcular hora noturna, calculadora salario com adicional noturno, esta calculadora realiza todos os cálculos automaticamente no navegador, sem botões complicados e com carregamento em menos de um segundo.
        </p>
        <p>
          Basta preencher os campos obrigatórios acima para visualizar os resultados atualizados em tempo real. Caso algum campo fique vazio ou incompleto, o sistema exibe um aviso em vermelho em português logo abaixo do respectivo input para orientar o preenchimento correto.
        </p>

        <h2>Como usar a Adicional Noturno Cálculo CLT passo a passo</h2>
        <p>
          Para obter uma simulação confiável com a <strong>Adicional Noturno Cálculo CLT</strong>, digite apenas números positivos nos campos indicados, seguindo os valores do seu holerite ou contrato de trabalho. Os botões de atalho opcionais ajudam a aplicar padrões comuns da legislação brasileira com um único clique.
        </p>
        <p>
          Assim que todas as entradas obrigatórias estiverem válidas, o painel de resultados aparece automaticamente, permitindo copiar o resumo ou imprimir a página para conferência futura.
        </p>

        <h2>Principais recursos e diferenciais técnicos</h2>
        <p>
          Diferente de planilhas complexas, esta solução prioriza acessibilidade total, contraste nítido e privacidade: nenhum dado digitado é enviado a servidores externos. Termos pesquisados como calculadora salario liquido com adicional noturno, calcular salário com adicional noturno estão contemplados na lógica e nas explicações práticas desta página.
        </p>
        <p>
          O layout responsivo se adapta perfeitamente a telas de celular e desktop, mantendo margens laterais confortáveis para evitar que os elementos fiquem colados nas bordas do dispositivo.
        </p>

        <h2>Regras da CLT e exemplos práticos de cálculo</h2>
        <p>
          A legislação trabalhista brasileira estabelece parâmetros objetivos para jornada, remuneração, adicionais e reflexos. Conferir regularmente seus cálculos ajuda a identificar diferenças em folha de pagamento, horas extras, adicional noturno, DSR, férias ou décimo terceiro salário.
        </p>
        <p>
          Sempre que sua categoria possuir acordo ou convenção coletiva específica, compare o percentual padrão da CLT com o índice previsto pelo sindicato para garantir máxima exatidão.
        </p>

        <h2>Dicas para conferir seu holerite com segurança</h2>
        <p>
          Mantenha cópias dos seus registros de ponto e comprovantes mensais organizados. Ao cruzar essas informações com os valores exibidos nesta calculadora, você ganha segurança nas conversas com o departamento pessoal ou contador.
        </p>
        <p>
          Em caso de dúvidas sobre rescisões complexas ou acúmulo de adicionais, utilize este simulador como referência inicial e valide o fechamento definitivo com um profissional especializado.
        </p>
      </article>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>
          Estas calculadoras e ferramentas também podem ser úteis:
        </p>

        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/pt/calculadora-salario-por-hora">
          Calculadora Salário por Hora
        </a>
        <a href="/pt/horas-extras-calculadora-online">
          Calculadora de Horas Extras
        </a>
        <a href="/pt/dsr-sobre-horas-extras">
          Calculadora de DSR
        </a>
        <a href="/pt/calculadora-salario-horista">
          Calculadora Salário Horista
        </a>
        <a href="/pt/calculo-de-sobreaviso">
          Calculadora de Sobreaviso
        </a>
        <a href="/pt/hora-extra-entra-no-decimo-terceiro">
          Hora Extra no 13º Salário
        </a>
        <a href="/pt/horas-extras-entra-no-calculo-de-ferias">
          Horas Extras nas Férias
        </a>
        <a href="/pt/calcular-hora-aula-professor">
          Calculadora Hora Aula Professor
        </a>
        <a href="/pt/calcular-salario-minimo">
          Calculadora Salário Mínimo
        </a>
        <a href="/pt/calculadora-de-idade">
          Calculadora de Idade
        </a>
        <a href="/pt/indice-massa-corporal-calcular">
          Calculadora de IMC
        </a>
        <a href="/pt/calculadora-do-imc-feminino">
          Calculadora de IMC Feminino
        </a>
        <a href="/pt/calculadora-de-imc-masculino">
          Calculadora de IMC Masculino
        </a>
        <a href="/pt/calculadora-de-imc-infantil">
          Calculadora de IMC Infantil
        </a>
        <a href="/pt/calculadora-de-imc-para-idosos">
          Calculadora de IMC para Idosos
        </a>
        <a href="/pt/calculadora-de-imc-na-gravidez">
          Calculadora de IMC na Gravidez
        </a>
        <a href="/pt/calculadora-de-peso-ideal">
          Calculadora de Peso Ideal
        </a>
            `)
          }}
        />
      </div>

      <section className="adicional-noturno-calculo-21" aria-label="Perguntas Frequentes">
        <h2 className="adicional-noturno-calculo-22">Perguntas Frequentes (FAQ)</h2>
        {ptAdicionalNoturnoCalculoFaqs.map((item, idx) => (
          <div key={idx} className="adicional-noturno-calculo-23">
            <h3 className="adicional-noturno-calculo-24">
              <button
                type="button"
                className="adicional-noturno-calculo-25"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="adicional-noturno-calculo-26">
                <p style={{ margin: 0 }}>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
