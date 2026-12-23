"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { ptCalculoDeSobreavisoFaqs } from "./faq";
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
  const [standbyHours, setStandbyHours] = useState("");

  const salN = parseFloat(salary.replace(",", "."));
  const hrsN = parseFloat(monthlyHours.replace(",", "."));
  const sbN = parseFloat(standbyHours.replace(",", "."));

  const salErr = !salary.trim() || isNaN(salN) || salN <= 0 ? "Por favor, preencha seu input corretamente." : "";
  const hrsErr = !monthlyHours.trim() || isNaN(hrsN) || hrsN <= 0 ? "Por favor, preencha seu input corretamente." : "";
  const sbErr = !standbyHours.trim() || isNaN(sbN) || sbN <= 0 ? "Por favor, preencha seu input corretamente." : "";
  const isValid = !salErr && !hrsErr && !sbErr;

  const baseHour = isValid ? salN / hrsN : 0;
  const standbyRate = baseHour / 3;
  const standbyTotal = standbyRate * sbN;
  const dsr = standbyTotal / 5;
  const totalPay = standbyTotal + dsr;

  const handleReset = () => { setSalary(""); setMonthlyHours(""); setStandbyHours(""); setCopied(false); };
  const summaryText = isValid ? `Hora Sobreaviso (1/3): ${fmtBRL(standbyRate)} | Total Sobreaviso: ${fmtBRL(standbyTotal)} | DSR: ${fmtBRL(dsr)} | Total: ${fmtBRL(totalPay)}` : "";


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
    <div className="calculo-de-sobreaviso-1">
      <h1 className="calculo-de-sobreaviso-2">Cálculo de Sobreaviso – Adicional de 1/3 e Reflexo DSR</h1>

      <section className="calculo-de-sobreaviso-3" aria-label="Cálculo de Sobreaviso CLT">

        <div className="calculo-de-sobreaviso-4">
          <div className="calculo-de-sobreaviso-5">
            <label htmlFor="calculo-de-sobreaviso-sal" className="calculo-de-sobreaviso-6">Salário Mensal (R$)</label>
            <input id="calculo-de-sobreaviso-sal" type="number" inputMode="decimal" className="calculo-de-sobreaviso-7" value={salary} onChange={(e) => setSalary(e.target.value)} placeholder="Ex.: 4000" aria-invalid={Boolean(salErr)} />
            {salErr && <p className="calculo-de-sobreaviso-8" role="alert">{salErr}</p>}
          </div>
          <div className="calculo-de-sobreaviso-5">
            <label htmlFor="calculo-de-sobreaviso-hrs" className="calculo-de-sobreaviso-6">Carga Horária Mensal (horas)</label>
            <input id="calculo-de-sobreaviso-hrs" type="number" inputMode="decimal" className="calculo-de-sobreaviso-7" value={monthlyHours} onChange={(e) => setMonthlyHours(e.target.value)} placeholder="Ex.: 220" aria-invalid={Boolean(hrsErr)} />
            {hrsErr && <p className="calculo-de-sobreaviso-8" role="alert">{hrsErr}</p>}
          </div>
          <div className="calculo-de-sobreaviso-5">
            <label htmlFor="calculo-de-sobreaviso-sb" className="calculo-de-sobreaviso-6">Horas de Sobreaviso (plantão)</label>
            <input id="calculo-de-sobreaviso-sb" type="number" inputMode="decimal" className="calculo-de-sobreaviso-7" value={standbyHours} onChange={(e) => setStandbyHours(e.target.value)} placeholder="Ex.: 24" aria-invalid={Boolean(sbErr)} />
            {sbErr && <p className="calculo-de-sobreaviso-8" role="alert">{sbErr}</p>}
          </div>
        </div>


        {isValid && (
          <div className="calculo-de-sobreaviso-11" aria-live="polite">
            <p className="calculo-de-sobreaviso-12">Resultado Calculado Automaticamente</p>
            <div className="calculo-de-sobreaviso-13">

            <div className="calculo-de-sobreaviso-14"><span className="calculo-de-sobreaviso-15">Valor Hora Sobreaviso (1/3)</span><span className="calculo-de-sobreaviso-16">{fmtBRL(standbyRate)}</span></div>
            <div className="calculo-de-sobreaviso-14"><span className="calculo-de-sobreaviso-15">Total de Sobreaviso</span><span className="calculo-de-sobreaviso-16">{fmtBRL(standbyTotal)}</span></div>
            <div className="calculo-de-sobreaviso-14"><span className="calculo-de-sobreaviso-15">Reflexo DSR Estimado</span><span className="calculo-de-sobreaviso-16">{fmtBRL(dsr)}</span></div>
            <div className="calculo-de-sobreaviso-14"><span className="calculo-de-sobreaviso-15">Total com DSR</span><span className="calculo-de-sobreaviso-16">{fmtBRL(totalPay)}</span></div>

            </div>
            <div className="calculo-de-sobreaviso-17">
              <button type="button" className="calculo-de-sobreaviso-18" onClick={handleCopy}>
                {copied ? "Copiado!" : "Copiar Resultado"}
              </button>
              <button type="button" className="calculo-de-sobreaviso-19" onClick={handlePrint}>
                Imprimir
              </button>
              <button type="button" className="calculo-de-sobreaviso-19" onClick={handleReset}>
                Limpar
              </button>
            </div>
          </div>
        )}
      </section>

      <article className="calculo-de-sobreaviso-20">
        <p>
          A ferramenta <strong>Cálculo de Sobreaviso CLT</strong> foi desenvolvida para oferecer precisão imediata, rapidez e facilidade para quem precisa consultar valores trabalhistas com base na CLT. Se você busca cálculo de sobreaviso, esta calculadora realiza todos os cálculos automaticamente no navegador, sem botões complicados e com carregamento em menos de um segundo.
        </p>
        <p>
          Basta preencher os campos obrigatórios acima para visualizar os resultados atualizados em tempo real. Caso algum campo fique vazio ou incompleto, o sistema exibe um aviso em vermelho em português logo abaixo do respectivo input para orientar o preenchimento correto.
        </p>

        <h2>Como usar a Cálculo de Sobreaviso CLT passo a passo</h2>
        <p>
          Para obter uma simulação confiável com a <strong>Cálculo de Sobreaviso CLT</strong>, digite apenas números positivos nos campos indicados, seguindo os valores do seu holerite ou contrato de trabalho. Os botões de atalho opcionais ajudam a aplicar padrões comuns da legislação brasileira com um único clique.
        </p>
        <p>
          Assim que todas as entradas obrigatórias estiverem válidas, o painel de resultados aparece automaticamente, permitindo copiar o resumo ou imprimir a página para conferência futura.
        </p>

        <h2>Principais recursos e diferenciais técnicos</h2>
        <p>
          Diferente de planilhas complexas, esta solução prioriza acessibilidade total, contraste nítido e privacidade: nenhum dado digitado é enviado a servidores externos. Termos pesquisados como cálculo de sobreaviso estão contemplados na lógica e nas explicações práticas desta página.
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
        <a href="/pt/adicional-noturno-calculo">
          Calculadora de Adicional Noturno
        </a>
        <a href="/pt/dsr-sobre-horas-extras">
          Calculadora de DSR
        </a>
        <a href="/pt/calculadora-salario-horista">
          Calculadora Salário Horista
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

      <section className="calculo-de-sobreaviso-21" aria-label="Perguntas Frequentes">
        <h2 className="calculo-de-sobreaviso-22">Perguntas Frequentes (FAQ)</h2>
        {ptCalculoDeSobreavisoFaqs.map((item, idx) => (
          <div key={idx} className="calculo-de-sobreaviso-23">
            <h3 className="calculo-de-sobreaviso-24">
              <button
                type="button"
                className="calculo-de-sobreaviso-25"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="calculo-de-sobreaviso-26">
                <p style={{ margin: 0 }}>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
