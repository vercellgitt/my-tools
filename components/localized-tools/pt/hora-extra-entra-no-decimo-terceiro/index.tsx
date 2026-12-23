"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { ptHoraExtraEntraNoDecimoTerceiroFaqs } from "./faq";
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
  const [monthsWorked, setMonthsWorked] = useState("");
  const [avgOvertime, setAvgOvertime] = useState("");

  const salN = parseFloat(salary.replace(",", "."));
  const monN = parseInt(monthsWorked, 10);
  const avgN = parseFloat(avgOvertime.replace(",", "."));

  const salErr = !salary.trim() || isNaN(salN) || salN <= 0 ? "Por favor, preencha seu input corretamente." : "";
  const monErr = !monthsWorked.trim() || isNaN(monN) || monN < 1 || monN > 12 ? "Por favor, preencha seu input corretamente." : "";
  const avgErr = !avgOvertime.trim() || isNaN(avgN) || avgN < 0 ? "Por favor, preencha seu input corretamente." : "";
  const isValid = !salErr && !monErr && !avgErr;

  const base13 = isValid ? (salN / 12) * monN : 0;
  const reflexo13 = isValid ? (avgN / 12) * monN : 0;
  const total13 = base13 + reflexo13;
  const firstInstallment = total13 / 2;

  const handleReset = () => { setSalary(""); setMonthsWorked(""); setAvgOvertime(""); setCopied(false); };
  const summaryText = isValid ? `13º Base: ${fmtBRL(base13)} | Reflexo HE: ${fmtBRL(reflexo13)} | Total Bruto 13º: ${fmtBRL(total13)} | 1ª Parcela: ${fmtBRL(firstInstallment)}` : "";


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
    <div className="hora-extra-entra-no-decimo-terceiro-1">
      <h1 className="hora-extra-entra-no-decimo-terceiro-2">Hora Extra Entra no Décimo Terceiro – Cálculo de Reflexo</h1>

      <section className="hora-extra-entra-no-decimo-terceiro-3" aria-label="Hora Extra no 13º Salário">

        <div className="hora-extra-entra-no-decimo-terceiro-4">
          <div className="hora-extra-entra-no-decimo-terceiro-5">
            <label htmlFor="hora-extra-entra-no-decimo-terceiro-sal" className="hora-extra-entra-no-decimo-terceiro-6">Salário Base Mensal (R$)</label>
            <input id="hora-extra-entra-no-decimo-terceiro-sal" type="number" inputMode="decimal" className="hora-extra-entra-no-decimo-terceiro-7" value={salary} onChange={(e) => setSalary(e.target.value)} placeholder="Ex.: 3200" aria-invalid={Boolean(salErr)} />
            {salErr && <p className="hora-extra-entra-no-decimo-terceiro-8" role="alert">{salErr}</p>}
          </div>
          <div className="hora-extra-entra-no-decimo-terceiro-5">
            <label htmlFor="hora-extra-entra-no-decimo-terceiro-mon" className="hora-extra-entra-no-decimo-terceiro-6">Meses Trabalhados no Ano (1 a 12)</label>
            <input id="hora-extra-entra-no-decimo-terceiro-mon" type="number" inputMode="numeric" min="1" max="12" className="hora-extra-entra-no-decimo-terceiro-7" value={monthsWorked} onChange={(e) => setMonthsWorked(e.target.value)} placeholder="Ex.: 12" aria-invalid={Boolean(monErr)} />
            {monErr && <p className="hora-extra-entra-no-decimo-terceiro-8" role="alert">{monErr}</p>}
          </div>
          <div className="hora-extra-entra-no-decimo-terceiro-5">
            <label htmlFor="hora-extra-entra-no-decimo-terceiro-avg" className="hora-extra-entra-no-decimo-terceiro-6">Média Mensal de Horas Extras + DSR (R$)</label>
            <input id="hora-extra-entra-no-decimo-terceiro-avg" type="number" inputMode="decimal" min="0" className="hora-extra-entra-no-decimo-terceiro-7" value={avgOvertime} onChange={(e) => setAvgOvertime(e.target.value)} placeholder="Ex.: 450" aria-invalid={Boolean(avgErr)} />
            {avgErr && <p className="hora-extra-entra-no-decimo-terceiro-8" role="alert">{avgErr}</p>}
          </div>
        </div>


        {isValid && (
          <div className="hora-extra-entra-no-decimo-terceiro-11" aria-live="polite">
            <p className="hora-extra-entra-no-decimo-terceiro-12">Resultado Calculado Automaticamente</p>
            <div className="hora-extra-entra-no-decimo-terceiro-13">

            <div className="hora-extra-entra-no-decimo-terceiro-14"><span className="hora-extra-entra-no-decimo-terceiro-15">13º Salário Base</span><span className="hora-extra-entra-no-decimo-terceiro-16">{fmtBRL(base13)}</span></div>
            <div className="hora-extra-entra-no-decimo-terceiro-14"><span className="hora-extra-entra-no-decimo-terceiro-15">Reflexo de Horas Extras + DSR</span><span className="hora-extra-entra-no-decimo-terceiro-16">{fmtBRL(reflexo13)}</span></div>
            <div className="hora-extra-entra-no-decimo-terceiro-14"><span className="hora-extra-entra-no-decimo-terceiro-15">13º Total Bruto</span><span className="hora-extra-entra-no-decimo-terceiro-16">{fmtBRL(total13)}</span></div>
            <div className="hora-extra-entra-no-decimo-terceiro-14"><span className="hora-extra-entra-no-decimo-terceiro-15">1ª Parcela (sem descontos)</span><span className="hora-extra-entra-no-decimo-terceiro-16">{fmtBRL(firstInstallment)}</span></div>

            </div>
            <div className="hora-extra-entra-no-decimo-terceiro-17">
              <button type="button" className="hora-extra-entra-no-decimo-terceiro-18" onClick={handleCopy}>
                {copied ? "Copiado!" : "Copiar Resultado"}
              </button>
              <button type="button" className="hora-extra-entra-no-decimo-terceiro-19" onClick={handlePrint}>
                Imprimir
              </button>
              <button type="button" className="hora-extra-entra-no-decimo-terceiro-19" onClick={handleReset}>
                Limpar
              </button>
            </div>
          </div>
        )}
      </section>

      <article className="hora-extra-entra-no-decimo-terceiro-20">
        <p>
          A ferramenta <strong>Hora Extra no 13º Salário</strong> foi desenvolvida para oferecer precisão imediata, rapidez e facilidade para quem precisa consultar valores trabalhistas com base na CLT. Se você busca hora extra entra no decimo terceiro, hora extra conta no decimo terceiro, horas extras conta no décimo terceiro, esta calculadora realiza todos os cálculos automaticamente no navegador, sem botões complicados e com carregamento em menos de um segundo.
        </p>
        <p>
          Basta preencher os campos obrigatórios acima para visualizar os resultados atualizados em tempo real. Caso algum campo fique vazio ou incompleto, o sistema exibe um aviso em vermelho em português logo abaixo do respectivo input para orientar o preenchimento correto.
        </p>

        <h2>Como usar a Hora Extra no 13º Salário passo a passo</h2>
        <p>
          Para obter uma simulação confiável com a <strong>Hora Extra no 13º Salário</strong>, digite apenas números positivos nos campos indicados, seguindo os valores do seu holerite ou contrato de trabalho. Os botões de atalho opcionais ajudam a aplicar padrões comuns da legislação brasileira com um único clique.
        </p>
        <p>
          Assim que todas as entradas obrigatórias estiverem válidas, o painel de resultados aparece automaticamente, permitindo copiar o resumo ou imprimir a página para conferência futura.
        </p>

        <h2>Principais recursos e diferenciais técnicos</h2>
        <p>
          Diferente de planilhas complexas, esta solução prioriza acessibilidade total, contraste nítido e privacidade: nenhum dado digitado é enviado a servidores externos. Termos pesquisados como hora extra entra no decimo terceiro estão contemplados na lógica e nas explicações práticas desta página.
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
        <a href="/pt/calculo-de-sobreaviso">
          Calculadora de Sobreaviso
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

      <section className="hora-extra-entra-no-decimo-terceiro-21" aria-label="Perguntas Frequentes">
        <h2 className="hora-extra-entra-no-decimo-terceiro-22">Perguntas Frequentes (FAQ)</h2>
        {ptHoraExtraEntraNoDecimoTerceiroFaqs.map((item, idx) => (
          <div key={idx} className="hora-extra-entra-no-decimo-terceiro-23">
            <h3 className="hora-extra-entra-no-decimo-terceiro-24">
              <button
                type="button"
                className="hora-extra-entra-no-decimo-terceiro-25"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="hora-extra-entra-no-decimo-terceiro-26">
                <p style={{ margin: 0 }}>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
