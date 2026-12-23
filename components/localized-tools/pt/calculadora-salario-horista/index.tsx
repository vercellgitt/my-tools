"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { ptCalculadoraSalarioHoristaFaqs } from "./faq";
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

  const [hourRate, setHourRate] = useState("");
  const [workedHours, setWorkedHours] = useState("");
  const [workDays, setWorkDays] = useState("");
  const [restDays, setRestDays] = useState("");

  const rateN = parseFloat(hourRate.replace(",", "."));
  const hrsN = parseFloat(workedHours.replace(",", "."));
  const workN = parseInt(workDays, 10);
  const restN = parseInt(restDays, 10);

  const rateErr = !hourRate.trim() || isNaN(rateN) || rateN <= 0 ? "Por favor, preencha seu input corretamente." : "";
  const hrsErr = !workedHours.trim() || isNaN(hrsN) || hrsN <= 0 ? "Por favor, preencha seu input corretamente." : "";
  const workErr = !workDays.trim() || isNaN(workN) || workN <= 0 ? "Por favor, preencha seu input corretamente." : "";
  const restErr = !restDays.trim() || isNaN(restN) || restN <= 0 ? "Por favor, preencha seu input corretamente." : "";
  const isValid = !rateErr && !hrsErr && !workErr && !restErr;

  const basePay = isValid ? rateN * hrsN : 0;
  const dsr = isValid ? (basePay / workN) * restN : 0;
  const gross = basePay + dsr;
  const fgts = gross * 0.08;
  const inss = isValid ? calcINSS(gross) : 0;
  const net = gross - inss;

  const handleReset = () => { setHourRate(""); setWorkedHours(""); setWorkDays(""); setRestDays(""); setCopied(false); };
  const summaryText = isValid ? `Salário Base: ${fmtBRL(basePay)} | DSR: ${fmtBRL(dsr)} | Bruto: ${fmtBRL(gross)} | FGTS (8%): ${fmtBRL(fgts)} | Líquido: ${fmtBRL(net)}` : "";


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
    <div className="calculadora-salario-horista-1">
      <h1 className="calculadora-salario-horista-2">Calculadora Salário Horista – DSR Horista e Descontos CLT</h1>

      <section className="calculadora-salario-horista-3" aria-label="Calculadora Salário Horista">

        <div className="calculadora-salario-horista-4">
          <div className="calculadora-salario-horista-5">
            <label htmlFor="calculadora-salario-horista-rate" className="calculadora-salario-horista-6">Valor da Hora (R$)</label>
            <input id="calculadora-salario-horista-rate" type="number" inputMode="decimal" className="calculadora-salario-horista-7" value={hourRate} onChange={(e) => setHourRate(e.target.value)} placeholder="Ex.: 18.50" aria-invalid={Boolean(rateErr)} />
            {rateErr && <p className="calculadora-salario-horista-8" role="alert">{rateErr}</p>}
          </div>
          <div className="calculadora-salario-horista-5">
            <label htmlFor="calculadora-salario-horista-hrs" className="calculadora-salario-horista-6">Total de Horas Trabalhadas no Mês</label>
            <input id="calculadora-salario-horista-hrs" type="number" inputMode="decimal" className="calculadora-salario-horista-7" value={workedHours} onChange={(e) => setWorkedHours(e.target.value)} placeholder="Ex.: 160" aria-invalid={Boolean(hrsErr)} />
            {hrsErr && <p className="calculadora-salario-horista-8" role="alert">{hrsErr}</p>}
          </div>
          <div className="calculadora-salario-horista-5">
            <label htmlFor="calculadora-salario-horista-work" className="calculadora-salario-horista-6">Dias Úteis</label>
            <input id="calculadora-salario-horista-work" type="number" inputMode="numeric" className="calculadora-salario-horista-7" value={workDays} onChange={(e) => setWorkDays(e.target.value)} placeholder="Ex.: 25" aria-invalid={Boolean(workErr)} />
            {workErr && <p className="calculadora-salario-horista-8" role="alert">{workErr}</p>}
          </div>
          <div className="calculadora-salario-horista-5">
            <label htmlFor="calculadora-salario-horista-rest" className="calculadora-salario-horista-6">Domingos e Feriados</label>
            <input id="calculadora-salario-horista-rest" type="number" inputMode="numeric" className="calculadora-salario-horista-7" value={restDays} onChange={(e) => setRestDays(e.target.value)} placeholder="Ex.: 5" aria-invalid={Boolean(restErr)} />
            {restErr && <p className="calculadora-salario-horista-8" role="alert">{restErr}</p>}
          </div>
        </div>


        {isValid && (
          <div className="calculadora-salario-horista-11" aria-live="polite">
            <p className="calculadora-salario-horista-12">Resultado Calculado Automaticamente</p>
            <div className="calculadora-salario-horista-13">

            <div className="calculadora-salario-horista-14"><span className="calculadora-salario-horista-15">Salário das Horas Trabalhadas</span><span className="calculadora-salario-horista-16">{fmtBRL(basePay)}</span></div>
            <div className="calculadora-salario-horista-14"><span className="calculadora-salario-horista-15">DSR Horista</span><span className="calculadora-salario-horista-16">{fmtBRL(dsr)}</span></div>
            <div className="calculadora-salario-horista-14"><span className="calculadora-salario-horista-15">Salário Bruto Total</span><span className="calculadora-salario-horista-16">{fmtBRL(gross)}</span></div>
            <div className="calculadora-salario-horista-14"><span className="calculadora-salario-horista-15">FGTS (8% depositado)</span><span className="calculadora-salario-horista-16">{fmtBRL(fgts)}</span></div>
            <div className="calculadora-salario-horista-14"><span className="calculadora-salario-horista-15">INSS Estimado</span><span className="calculadora-salario-horista-16">{fmtBRL(inss)}</span></div>
            <div className="calculadora-salario-horista-14"><span className="calculadora-salario-horista-15">Salário Líquido Estimado</span><span className="calculadora-salario-horista-16">{fmtBRL(net)}</span></div>

            </div>
            <div className="calculadora-salario-horista-17">
              <button type="button" className="calculadora-salario-horista-18" onClick={handleCopy}>
                {copied ? "Copiado!" : "Copiar Resultado"}
              </button>
              <button type="button" className="calculadora-salario-horista-19" onClick={handlePrint}>
                Imprimir
              </button>
              <button type="button" className="calculadora-salario-horista-19" onClick={handleReset}>
                Limpar
              </button>
            </div>
          </div>
        )}
      </section>

      <article className="calculadora-salario-horista-20">
        <p>
          A ferramenta <strong>Calculadora Salário Horista</strong> foi desenvolvida para oferecer precisão imediata, rapidez e facilidade para quem precisa consultar valores trabalhistas com base na CLT. Se você busca calculadora salario horista, dsr horista, calculadora horista, calculadora salário horista, esta calculadora realiza todos os cálculos automaticamente no navegador, sem botões complicados e com carregamento em menos de um segundo.
        </p>
        <p>
          Basta preencher os campos obrigatórios acima para visualizar os resultados atualizados em tempo real. Caso algum campo fique vazio ou incompleto, o sistema exibe um aviso em vermelho em português logo abaixo do respectivo input para orientar o preenchimento correto.
        </p>

        <h2>Como usar a Calculadora Salário Horista passo a passo</h2>
        <p>
          Para obter uma simulação confiável com a <strong>Calculadora Salário Horista</strong>, digite apenas números positivos nos campos indicados, seguindo os valores do seu holerite ou contrato de trabalho. Os botões de atalho opcionais ajudam a aplicar padrões comuns da legislação brasileira com um único clique.
        </p>
        <p>
          Assim que todas as entradas obrigatórias estiverem válidas, o painel de resultados aparece automaticamente, permitindo copiar o resumo ou imprimir a página para conferência futura.
        </p>

        <h2>Principais recursos e diferenciais técnicos</h2>
        <p>
          Diferente de planilhas complexas, esta solução prioriza acessibilidade total, contraste nítido e privacidade: nenhum dado digitado é enviado a servidores externos. Termos pesquisados como calculadora salario horista estão contemplados na lógica e nas explicações práticas desta página.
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

      <section className="calculadora-salario-horista-21" aria-label="Perguntas Frequentes">
        <h2 className="calculadora-salario-horista-22">Perguntas Frequentes (FAQ)</h2>
        {ptCalculadoraSalarioHoristaFaqs.map((item, idx) => (
          <div key={idx} className="calculadora-salario-horista-23">
            <h3 className="calculadora-salario-horista-24">
              <button
                type="button"
                className="calculadora-salario-horista-25"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="calculadora-salario-horista-26">
                <p style={{ margin: 0 }}>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
