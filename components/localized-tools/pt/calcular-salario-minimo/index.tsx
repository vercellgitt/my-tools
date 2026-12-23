"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { ptCalcularSalarioMinimoFaqs } from "./faq";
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

  const [minWage, setMinWage] = useState("");
  const [workedDays, setWorkedDays] = useState("");

  const mwN = parseFloat(minWage.replace(",", "."));
  const daysN = parseInt(workedDays, 10);

  const mwErr = !minWage.trim() || isNaN(mwN) || mwN <= 0 ? "Por favor, preencha seu input corretamente." : "";
  const daysErr = !workedDays.trim() || isNaN(daysN) || daysN < 1 || daysN > 30 ? "Por favor, preencha seu input corretamente." : "";
  const isValid = !mwErr && !daysErr;

  const daily = isValid ? mwN / 30 : 0;
  const hourly = isValid ? mwN / 220 : 0;
  const proportional = isValid ? daily * daysN : 0;
  const inss = isValid ? calcINSS(proportional) : 0;
  const net = proportional - inss;

  const handleReset = () => { setMinWage(""); setWorkedDays(""); setCopied(false); };
  const summaryText = isValid ? `Hora: ${fmtBRL(hourly)} | Dia: ${fmtBRL(daily)} | Proporcional (${daysN}d): ${fmtBRL(proportional)} | Líquido: ${fmtBRL(net)}` : "";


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
    <div className="calcular-salario-minimo-1">
      <h1 className="calcular-salario-minimo-2">Calcular Salário Mínimo – Valor Hora, Diário e Proporcional</h1>

      <section className="calcular-salario-minimo-3" aria-label="Calcular Salário Mínimo">

        <div className="calcular-salario-minimo-4">
          <div className="calcular-salario-minimo-5">
            <label htmlFor="calcular-salario-minimo-mw" className="calcular-salario-minimo-6">Valor do Salário Mínimo (R$)</label>
            <input id="calcular-salario-minimo-mw" type="number" inputMode="decimal" className="calcular-salario-minimo-7" value={minWage} onChange={(e) => setMinWage(e.target.value)} placeholder="Ex.: 1518" aria-invalid={Boolean(mwErr)} />
            <div className="calcular-salario-minimo-9">
              <button type="button" className="calcular-salario-minimo-10" onClick={() => setMinWage("1518")}>Nacional (R$ 1.518)</button>
              <button type="button" className="calcular-salario-minimo-10" onClick={() => setMinWage("1621")}>Referência 2026 (R$ 1.621)</button>
            </div>
            {mwErr && <p className="calcular-salario-minimo-8" role="alert">{mwErr}</p>}
          </div>
          <div className="calcular-salario-minimo-5">
            <label htmlFor="calcular-salario-minimo-days" className="calcular-salario-minimo-6">Dias Trabalhados no Mês (1 a 30)</label>
            <input id="calcular-salario-minimo-days" type="number" inputMode="numeric" min="1" max="30" className="calcular-salario-minimo-7" value={workedDays} onChange={(e) => setWorkedDays(e.target.value)} placeholder="Ex.: 30" aria-invalid={Boolean(daysErr)} />
            {daysErr && <p className="calcular-salario-minimo-8" role="alert">{daysErr}</p>}
          </div>
        </div>


        {isValid && (
          <div className="calcular-salario-minimo-11" aria-live="polite">
            <p className="calcular-salario-minimo-12">Resultado Calculado Automaticamente</p>
            <div className="calcular-salario-minimo-13">

            <div className="calcular-salario-minimo-14"><span className="calcular-salario-minimo-15">Valor por Hora (220h)</span><span className="calcular-salario-minimo-16">{fmtBRL(hourly)}</span></div>
            <div className="calcular-salario-minimo-14"><span className="calcular-salario-minimo-15">Valor por Dia</span><span className="calcular-salario-minimo-16">{fmtBRL(daily)}</span></div>
            <div className="calcular-salario-minimo-14"><span className="calcular-salario-minimo-15">Salário Proporcional</span><span className="calcular-salario-minimo-16">{fmtBRL(proportional)}</span></div>
            <div className="calcular-salario-minimo-14"><span className="calcular-salario-minimo-15">INSS Estimado</span><span className="calcular-salario-minimo-16">{fmtBRL(inss)}</span></div>
            <div className="calcular-salario-minimo-14"><span className="calcular-salario-minimo-15">Líquido Estimado</span><span className="calcular-salario-minimo-16">{fmtBRL(net)}</span></div>

            </div>
            <div className="calcular-salario-minimo-17">
              <button type="button" className="calcular-salario-minimo-18" onClick={handleCopy}>
                {copied ? "Copiado!" : "Copiar Resultado"}
              </button>
              <button type="button" className="calcular-salario-minimo-19" onClick={handlePrint}>
                Imprimir
              </button>
              <button type="button" className="calcular-salario-minimo-19" onClick={handleReset}>
                Limpar
              </button>
            </div>
          </div>
        )}
      </section>

      <article className="calcular-salario-minimo-20">
        <p>
          A ferramenta <strong>Calcular Salário Mínimo</strong> foi desenvolvida para oferecer precisão imediata, rapidez e facilidade para quem precisa consultar valores trabalhistas com base na CLT. Se você busca calcular salario minimo, esta calculadora realiza todos os cálculos automaticamente no navegador, sem botões complicados e com carregamento em menos de um segundo.
        </p>
        <p>
          Basta preencher os campos obrigatórios acima para visualizar os resultados atualizados em tempo real. Caso algum campo fique vazio ou incompleto, o sistema exibe um aviso em vermelho em português logo abaixo do respectivo input para orientar o preenchimento correto.
        </p>

        <h2>Como usar a Calcular Salário Mínimo passo a passo</h2>
        <p>
          Para obter uma simulação confiável com a <strong>Calcular Salário Mínimo</strong>, digite apenas números positivos nos campos indicados, seguindo os valores do seu holerite ou contrato de trabalho. Os botões de atalho opcionais ajudam a aplicar padrões comuns da legislação brasileira com um único clique.
        </p>
        <p>
          Assim que todas as entradas obrigatórias estiverem válidas, o painel de resultados aparece automaticamente, permitindo copiar o resumo ou imprimir a página para conferência futura.
        </p>

        <h2>Principais recursos e diferenciais técnicos</h2>
        <p>
          Diferente de planilhas complexas, esta solução prioriza acessibilidade total, contraste nítido e privacidade: nenhum dado digitado é enviado a servidores externos. Termos pesquisados como calcular salario minimo estão contemplados na lógica e nas explicações práticas desta página.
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
        <a href="/pt/hora-extra-entra-no-decimo-terceiro">
          Hora Extra no 13º Salário
        </a>
        <a href="/pt/horas-extras-entra-no-calculo-de-ferias">
          Horas Extras nas Férias
        </a>
        <a href="/pt/calcular-hora-aula-professor">
          Calculadora Hora Aula Professor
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

      <section className="calcular-salario-minimo-21" aria-label="Perguntas Frequentes">
        <h2 className="calcular-salario-minimo-22">Perguntas Frequentes (FAQ)</h2>
        {ptCalcularSalarioMinimoFaqs.map((item, idx) => (
          <div key={idx} className="calcular-salario-minimo-23">
            <h3 className="calcular-salario-minimo-24">
              <button
                type="button"
                className="calcular-salario-minimo-25"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="calcular-salario-minimo-26">
                <p style={{ margin: 0 }}>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
