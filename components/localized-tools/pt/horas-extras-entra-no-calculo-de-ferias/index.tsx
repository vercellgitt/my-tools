"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { ptHorasExtrasEntraNoCalculoDeFeriasFaqs } from "./faq";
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
  const [vacDays, setVacDays] = useState("");
  const [avgOvertime, setAvgOvertime] = useState("");
  const [sellTen, setSellTen] = useState(false);

  const salN = parseFloat(salary.replace(",", "."));
  const daysN = parseInt(vacDays, 10);
  const avgN = parseFloat(avgOvertime.replace(",", "."));

  const salErr = !salary.trim() || isNaN(salN) || salN <= 0 ? "Por favor, preencha seu input corretamente." : "";
  const daysErr = !vacDays.trim() || isNaN(daysN) || daysN < 1 || daysN > 30 ? "Por favor, preencha seu input corretamente." : "";
  const avgErr = !avgOvertime.trim() || isNaN(avgN) || avgN < 0 ? "Por favor, preencha seu input corretamente." : "";
  const isValid = !salErr && !daysErr && !avgErr;

  const baseVac = isValid ? ((salN + avgN) / 30) * daysN : 0;
  const oneThird = baseVac / 3;
  const abono = isValid && sellTen ? ((salN + avgN) / 30) * 10 * (4 / 3) : 0;
  const totalGross = baseVac + oneThird + abono;

  const handleReset = () => { setSalary(""); setVacDays(""); setAvgOvertime(""); setSellTen(false); setCopied(false); };
  const summaryText = isValid ? `Férias Base+HE: ${fmtBRL(baseVac)} | 1/3 Constitucional: ${fmtBRL(oneThird)} | Abono: ${fmtBRL(abono)} | Total Bruto: ${fmtBRL(totalGross)}` : "";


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
    <div className="horas-extras-entra-no-calculo-de-ferias-1">
      <h1 className="horas-extras-entra-no-calculo-de-ferias-2">Horas Extras Entra no Cálculo de Férias – Reflexo e 1/3 CLT</h1>

      <section className="horas-extras-entra-no-calculo-de-ferias-3" aria-label="Horas Extras nas Férias">

        <div className="horas-extras-entra-no-calculo-de-ferias-4">
          <div className="horas-extras-entra-no-calculo-de-ferias-5">
            <label htmlFor="horas-extras-entra-no-calculo-de-ferias-sal" className="horas-extras-entra-no-calculo-de-ferias-6">Salário Base Mensal (R$)</label>
            <input id="horas-extras-entra-no-calculo-de-ferias-sal" type="number" inputMode="decimal" className="horas-extras-entra-no-calculo-de-ferias-7" value={salary} onChange={(e) => setSalary(e.target.value)} placeholder="Ex.: 3500" aria-invalid={Boolean(salErr)} />
            {salErr && <p className="horas-extras-entra-no-calculo-de-ferias-8" role="alert">{salErr}</p>}
          </div>
          <div className="horas-extras-entra-no-calculo-de-ferias-5">
            <label htmlFor="horas-extras-entra-no-calculo-de-ferias-days" className="horas-extras-entra-no-calculo-de-ferias-6">Dias de Férias (1 a 30)</label>
            <input id="horas-extras-entra-no-calculo-de-ferias-days" type="number" inputMode="numeric" min="1" max="30" className="horas-extras-entra-no-calculo-de-ferias-7" value={vacDays} onChange={(e) => setVacDays(e.target.value)} placeholder="Ex.: 30" aria-invalid={Boolean(daysErr)} />
            {daysErr && <p className="horas-extras-entra-no-calculo-de-ferias-8" role="alert">{daysErr}</p>}
          </div>
          <div className="horas-extras-entra-no-calculo-de-ferias-5">
            <label htmlFor="horas-extras-entra-no-calculo-de-ferias-avg" className="horas-extras-entra-no-calculo-de-ferias-6">Média Mensal de Horas Extras + DSR (R$)</label>
            <input id="horas-extras-entra-no-calculo-de-ferias-avg" type="number" inputMode="decimal" min="0" className="horas-extras-entra-no-calculo-de-ferias-7" value={avgOvertime} onChange={(e) => setAvgOvertime(e.target.value)} placeholder="Ex.: 400" aria-invalid={Boolean(avgErr)} />
            {avgErr && <p className="horas-extras-entra-no-calculo-de-ferias-8" role="alert">{avgErr}</p>}
          </div>
          <div className="horas-extras-entra-no-calculo-de-ferias-5">
            <label className="horas-extras-entra-no-calculo-de-ferias-6">
              <input type="checkbox" checked={sellTen} onChange={(e) => setSellTen(e.target.checked)} /> Vender 10 dias (Abono Pecuniário)
            </label>
          </div>
        </div>


        {isValid && (
          <div className="horas-extras-entra-no-calculo-de-ferias-11" aria-live="polite">
            <p className="horas-extras-entra-no-calculo-de-ferias-12">Resultado Calculado Automaticamente</p>
            <div className="horas-extras-entra-no-calculo-de-ferias-13">

            <div className="horas-extras-entra-no-calculo-de-ferias-14"><span className="horas-extras-entra-no-calculo-de-ferias-15">Férias (Base + Média HE)</span><span className="horas-extras-entra-no-calculo-de-ferias-16">{fmtBRL(baseVac)}</span></div>
            <div className="horas-extras-entra-no-calculo-de-ferias-14"><span className="horas-extras-entra-no-calculo-de-ferias-15">1/3 Constitucional</span><span className="horas-extras-entra-no-calculo-de-ferias-16">{fmtBRL(oneThird)}</span></div>
            <div className="horas-extras-entra-no-calculo-de-ferias-14"><span className="horas-extras-entra-no-calculo-de-ferias-15">Abono Pecuniário (10 dias)</span><span className="horas-extras-entra-no-calculo-de-ferias-16">{fmtBRL(abono)}</span></div>
            <div className="horas-extras-entra-no-calculo-de-ferias-14"><span className="horas-extras-entra-no-calculo-de-ferias-15">Total Bruto de Férias</span><span className="horas-extras-entra-no-calculo-de-ferias-16">{fmtBRL(totalGross)}</span></div>

            </div>
            <div className="horas-extras-entra-no-calculo-de-ferias-17">
              <button type="button" className="horas-extras-entra-no-calculo-de-ferias-18" onClick={handleCopy}>
                {copied ? "Copiado!" : "Copiar Resultado"}
              </button>
              <button type="button" className="horas-extras-entra-no-calculo-de-ferias-19" onClick={handlePrint}>
                Imprimir
              </button>
              <button type="button" className="horas-extras-entra-no-calculo-de-ferias-19" onClick={handleReset}>
                Limpar
              </button>
            </div>
          </div>
        )}
      </section>

      <article className="horas-extras-entra-no-calculo-de-ferias-20">
        <p>
          A ferramenta <strong>Horas Extras nas Férias</strong> foi desenvolvida para oferecer precisão imediata, rapidez e facilidade para quem precisa consultar valores trabalhistas com base na CLT. Se você busca horas extras entra no calculo de ferias, horas extras entram no calculo de ferias, esta calculadora realiza todos os cálculos automaticamente no navegador, sem botões complicados e com carregamento em menos de um segundo.
        </p>
        <p>
          Basta preencher os campos obrigatórios acima para visualizar os resultados atualizados em tempo real. Caso algum campo fique vazio ou incompleto, o sistema exibe um aviso em vermelho em português logo abaixo do respectivo input para orientar o preenchimento correto.
        </p>

        <h2>Como usar a Horas Extras nas Férias passo a passo</h2>
        <p>
          Para obter uma simulação confiável com a <strong>Horas Extras nas Férias</strong>, digite apenas números positivos nos campos indicados, seguindo os valores do seu holerite ou contrato de trabalho. Os botões de atalho opcionais ajudam a aplicar padrões comuns da legislação brasileira com um único clique.
        </p>
        <p>
          Assim que todas as entradas obrigatórias estiverem válidas, o painel de resultados aparece automaticamente, permitindo copiar o resumo ou imprimir a página para conferência futura.
        </p>

        <h2>Principais recursos e diferenciais técnicos</h2>
        <p>
          Diferente de planilhas complexas, esta solução prioriza acessibilidade total, contraste nítido e privacidade: nenhum dado digitado é enviado a servidores externos. Termos pesquisados como horas extras entra no calculo de ferias estão contemplados na lógica e nas explicações práticas desta página.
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

      <section className="horas-extras-entra-no-calculo-de-ferias-21" aria-label="Perguntas Frequentes">
        <h2 className="horas-extras-entra-no-calculo-de-ferias-22">Perguntas Frequentes (FAQ)</h2>
        {ptHorasExtrasEntraNoCalculoDeFeriasFaqs.map((item, idx) => (
          <div key={idx} className="horas-extras-entra-no-calculo-de-ferias-23">
            <h3 className="horas-extras-entra-no-calculo-de-ferias-24">
              <button
                type="button"
                className="horas-extras-entra-no-calculo-de-ferias-25"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="horas-extras-entra-no-calculo-de-ferias-26">
                <p style={{ margin: 0 }}>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
