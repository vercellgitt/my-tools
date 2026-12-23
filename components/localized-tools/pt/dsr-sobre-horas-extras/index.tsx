"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { ptDsrSobreHorasExtrasFaqs } from "./faq";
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

  const [variableValue, setVariableValue] = useState("");
  const [workDays, setWorkDays] = useState("");
  const [restDays, setRestDays] = useState("");

  const varN = parseFloat(variableValue.replace(",", "."));
  const workN = parseInt(workDays, 10);
  const restN = parseInt(restDays, 10);

  const varErr = !variableValue.trim() || isNaN(varN) || varN <= 0 ? "Por favor, preencha seu input corretamente." : "";
  const workErr = !workDays.trim() || isNaN(workN) || workN <= 0 ? "Por favor, preencha seu input corretamente." : "";
  const restErr = !restDays.trim() || isNaN(restN) || restN <= 0 ? "Por favor, preencha seu input corretamente." : "";
  const isValid = !varErr && !workErr && !restErr;

  const dsrValue = isValid ? (varN / workN) * restN : 0;
  const dsrPerDay = isValid ? varN / workN : 0;
  const totalWithDsr = isValid ? varN + dsrValue : 0;

  const handleReset = () => { setVariableValue(""); setWorkDays(""); setRestDays(""); setCopied(false); };
  const summaryText = isValid ? `DSR: ${fmtBRL(dsrValue)} | DSR/dia: ${fmtBRL(dsrPerDay)} | Total com DSR: ${fmtBRL(totalWithDsr)}` : "";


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
    <div className="dsr-sobre-horas-extras-1">
      <h1 className="dsr-sobre-horas-extras-2">DSR sobre Horas Extras – Reflexo, Comissão e Adicional Noturno</h1>

      <section className="dsr-sobre-horas-extras-3" aria-label="DSR sobre Horas Extras">

        <div className="dsr-sobre-horas-extras-4">
          <div className="dsr-sobre-horas-extras-5">
            <label htmlFor="dsr-sobre-horas-extras-var" className="dsr-sobre-horas-extras-6">Valor das Horas Extras / Comissão / Adicional (R$)</label>
            <input id="dsr-sobre-horas-extras-var" type="number" inputMode="decimal" className="dsr-sobre-horas-extras-7" value={variableValue} onChange={(e) => setVariableValue(e.target.value)} placeholder="Ex.: 650" aria-invalid={Boolean(varErr)} />
            {varErr && <p className="dsr-sobre-horas-extras-8" role="alert">{varErr}</p>}
          </div>
          <div className="dsr-sobre-horas-extras-5">
            <label htmlFor="dsr-sobre-horas-extras-work" className="dsr-sobre-horas-extras-6">Dias Úteis no Mês</label>
            <input id="dsr-sobre-horas-extras-work" type="number" inputMode="numeric" className="dsr-sobre-horas-extras-7" value={workDays} onChange={(e) => setWorkDays(e.target.value)} placeholder="Ex.: 25" aria-invalid={Boolean(workErr)} />
            {workErr && <p className="dsr-sobre-horas-extras-8" role="alert">{workErr}</p>}
          </div>
          <div className="dsr-sobre-horas-extras-5">
            <label htmlFor="dsr-sobre-horas-extras-rest" className="dsr-sobre-horas-extras-6">Domingos e Feriados no Mês</label>
            <input id="dsr-sobre-horas-extras-rest" type="number" inputMode="numeric" className="dsr-sobre-horas-extras-7" value={restDays} onChange={(e) => setRestDays(e.target.value)} placeholder="Ex.: 5" aria-invalid={Boolean(restErr)} />
            {restErr && <p className="dsr-sobre-horas-extras-8" role="alert">{restErr}</p>}
          </div>
        </div>


        {isValid && (
          <div className="dsr-sobre-horas-extras-11" aria-live="polite">
            <p className="dsr-sobre-horas-extras-12">Resultado Calculado Automaticamente</p>
            <div className="dsr-sobre-horas-extras-13">

            <div className="dsr-sobre-horas-extras-14"><span className="dsr-sobre-horas-extras-15">Valor do DSR</span><span className="dsr-sobre-horas-extras-16">{fmtBRL(dsrValue)}</span></div>
            <div className="dsr-sobre-horas-extras-14"><span className="dsr-sobre-horas-extras-15">DSR por Dia Útil</span><span className="dsr-sobre-horas-extras-16">{fmtBRL(dsrPerDay)}</span></div>
            <div className="dsr-sobre-horas-extras-14"><span className="dsr-sobre-horas-extras-15">Total (Variável + DSR)</span><span className="dsr-sobre-horas-extras-16">{fmtBRL(totalWithDsr)}</span></div>

            </div>
            <div className="dsr-sobre-horas-extras-17">
              <button type="button" className="dsr-sobre-horas-extras-18" onClick={handleCopy}>
                {copied ? "Copiado!" : "Copiar Resultado"}
              </button>
              <button type="button" className="dsr-sobre-horas-extras-19" onClick={handlePrint}>
                Imprimir
              </button>
              <button type="button" className="dsr-sobre-horas-extras-19" onClick={handleReset}>
                Limpar
              </button>
            </div>
          </div>
        )}
      </section>

      <article className="dsr-sobre-horas-extras-20">
        <p>
          A ferramenta <strong>DSR sobre Horas Extras</strong> foi desenvolvida para oferecer precisão imediata, rapidez e facilidade para quem precisa consultar valores trabalhistas com base na CLT. Se você busca dsr sobre horas extras, dsr de hora extra, dsr de horas extras, dsr hora extra, dsr sobre hora extra, esta calculadora realiza todos os cálculos automaticamente no navegador, sem botões complicados e com carregamento em menos de um segundo.
        </p>
        <p>
          Basta preencher os campos obrigatórios acima para visualizar os resultados atualizados em tempo real. Caso algum campo fique vazio ou incompleto, o sistema exibe um aviso em vermelho em português logo abaixo do respectivo input para orientar o preenchimento correto.
        </p>

        <h2>Como usar a DSR sobre Horas Extras passo a passo</h2>
        <p>
          Para obter uma simulação confiável com a <strong>DSR sobre Horas Extras</strong>, digite apenas números positivos nos campos indicados, seguindo os valores do seu holerite ou contrato de trabalho. Os botões de atalho opcionais ajudam a aplicar padrões comuns da legislação brasileira com um único clique.
        </p>
        <p>
          Assim que todas as entradas obrigatórias estiverem válidas, o painel de resultados aparece automaticamente, permitindo copiar o resumo ou imprimir a página para conferência futura.
        </p>

        <h2>Principais recursos e diferenciais técnicos</h2>
        <p>
          Diferente de planilhas complexas, esta solução prioriza acessibilidade total, contraste nítido e privacidade: nenhum dado digitado é enviado a servidores externos. Termos pesquisados como dsr horas extras, dsr s adicional noturno, dsr s horas extras, dsr salario, dsr variavel, hora dsr, horas dsr, horas faltas dsr, reflexo extra dsr, reflexo hora extra dsr, calcular dsr sobre comissão estão contemplados na lógica e nas explicações práticas desta página.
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

      <section className="dsr-sobre-horas-extras-21" aria-label="Perguntas Frequentes">
        <h2 className="dsr-sobre-horas-extras-22">Perguntas Frequentes (FAQ)</h2>
        {ptDsrSobreHorasExtrasFaqs.map((item, idx) => (
          <div key={idx} className="dsr-sobre-horas-extras-23">
            <h3 className="dsr-sobre-horas-extras-24">
              <button
                type="button"
                className="dsr-sobre-horas-extras-25"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="dsr-sobre-horas-extras-26">
                <p style={{ margin: 0 }}>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
