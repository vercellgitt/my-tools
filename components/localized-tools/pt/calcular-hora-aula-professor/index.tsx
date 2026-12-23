"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { ptCalcularHoraAulaProfessorFaqs } from "./faq";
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

  const [classRate, setClassRate] = useState("");
  const [weeklyClasses, setWeeklyClasses] = useState("");

  const rateN = parseFloat(classRate.replace(",", "."));
  const clsN = parseFloat(weeklyClasses.replace(",", "."));

  const rateErr = !classRate.trim() || isNaN(rateN) || rateN <= 0 ? "Por favor, preencha seu input corretamente." : "";
  const clsErr = !weeklyClasses.trim() || isNaN(clsN) || clsN <= 0 ? "Por favor, preencha seu input corretamente." : "";
  const isValid = !rateErr && !clsErr;

  const baseMonthly = isValid ? rateN * clsN * 4.5 : 0;
  const horaAtividade = baseMonthly * 0.05;
  const dsr = (baseMonthly + horaAtividade) / 6;
  const totalGross = baseMonthly + horaAtividade + dsr;

  const handleReset = () => { setClassRate(""); setWeeklyClasses(""); setCopied(false); };
  const summaryText = isValid ? `Base (4,5 sem): ${fmtBRL(baseMonthly)} | Hora-atividade (5%): ${fmtBRL(horaAtividade)} | DSR (1/6): ${fmtBRL(dsr)} | Total Bruto: ${fmtBRL(totalGross)}` : "";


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
    <div className="calcular-hora-aula-professor-1">
      <h1 className="calcular-hora-aula-professor-2">Calcular Hora Aula Professor – Hora-Atividade e DSR 1/6</h1>

      <section className="calcular-hora-aula-professor-3" aria-label="Calcular Hora Aula Professor">

        <div className="calcular-hora-aula-professor-4">
          <div className="calcular-hora-aula-professor-5">
            <label htmlFor="calcular-hora-aula-professor-rate" className="calcular-hora-aula-professor-6">Valor da Hora-Aula (R$)</label>
            <input id="calcular-hora-aula-professor-rate" type="number" inputMode="decimal" className="calcular-hora-aula-professor-7" value={classRate} onChange={(e) => setClassRate(e.target.value)} placeholder="Ex.: 45" aria-invalid={Boolean(rateErr)} />
            {rateErr && <p className="calcular-hora-aula-professor-8" role="alert">{rateErr}</p>}
          </div>
          <div className="calcular-hora-aula-professor-5">
            <label htmlFor="calcular-hora-aula-professor-cls" className="calcular-hora-aula-professor-6">Número de Aulas por Semana</label>
            <input id="calcular-hora-aula-professor-cls" type="number" inputMode="decimal" className="calcular-hora-aula-professor-7" value={weeklyClasses} onChange={(e) => setWeeklyClasses(e.target.value)} placeholder="Ex.: 20" aria-invalid={Boolean(clsErr)} />
            {clsErr && <p className="calcular-hora-aula-professor-8" role="alert">{clsErr}</p>}
          </div>
        </div>


        {isValid && (
          <div className="calcular-hora-aula-professor-11" aria-live="polite">
            <p className="calcular-hora-aula-professor-12">Resultado Calculado Automaticamente</p>
            <div className="calcular-hora-aula-professor-13">

            <div className="calcular-hora-aula-professor-14"><span className="calcular-hora-aula-professor-15">Salário Base Mensal (×4,5)</span><span className="calcular-hora-aula-professor-16">{fmtBRL(baseMonthly)}</span></div>
            <div className="calcular-hora-aula-professor-14"><span className="calcular-hora-aula-professor-15">Hora-Atividade (5%)</span><span className="calcular-hora-aula-professor-16">{fmtBRL(horaAtividade)}</span></div>
            <div className="calcular-hora-aula-professor-14"><span className="calcular-hora-aula-professor-15">DSR (1/6)</span><span className="calcular-hora-aula-professor-16">{fmtBRL(dsr)}</span></div>
            <div className="calcular-hora-aula-professor-14"><span className="calcular-hora-aula-professor-15">Total Bruto Mensal</span><span className="calcular-hora-aula-professor-16">{fmtBRL(totalGross)}</span></div>

            </div>
            <div className="calcular-hora-aula-professor-17">
              <button type="button" className="calcular-hora-aula-professor-18" onClick={handleCopy}>
                {copied ? "Copiado!" : "Copiar Resultado"}
              </button>
              <button type="button" className="calcular-hora-aula-professor-19" onClick={handlePrint}>
                Imprimir
              </button>
              <button type="button" className="calcular-hora-aula-professor-19" onClick={handleReset}>
                Limpar
              </button>
            </div>
          </div>
        )}
      </section>

      <article className="calcular-hora-aula-professor-20">
        <p>
          A ferramenta <strong>Calcular Hora Aula Professor</strong> foi desenvolvida para oferecer precisão imediata, rapidez e facilidade para quem precisa consultar valores trabalhistas com base na CLT. Se você busca calcular hora aula professor, esta calculadora realiza todos os cálculos automaticamente no navegador, sem botões complicados e com carregamento em menos de um segundo.
        </p>
        <p>
          Basta preencher os campos obrigatórios acima para visualizar os resultados atualizados em tempo real. Caso algum campo fique vazio ou incompleto, o sistema exibe um aviso em vermelho em português logo abaixo do respectivo input para orientar o preenchimento correto.
        </p>

        <h2>Como usar a Calcular Hora Aula Professor passo a passo</h2>
        <p>
          Para obter uma simulação confiável com a <strong>Calcular Hora Aula Professor</strong>, digite apenas números positivos nos campos indicados, seguindo os valores do seu holerite ou contrato de trabalho. Os botões de atalho opcionais ajudam a aplicar padrões comuns da legislação brasileira com um único clique.
        </p>
        <p>
          Assim que todas as entradas obrigatórias estiverem válidas, o painel de resultados aparece automaticamente, permitindo copiar o resumo ou imprimir a página para conferência futura.
        </p>

        <h2>Principais recursos e diferenciais técnicos</h2>
        <p>
          Diferente de planilhas complexas, esta solução prioriza acessibilidade total, contraste nítido e privacidade: nenhum dado digitado é enviado a servidores externos. Termos pesquisados como calcular hora aula professor estão contemplados na lógica e nas explicações práticas desta página.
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

      <section className="calcular-hora-aula-professor-21" aria-label="Perguntas Frequentes">
        <h2 className="calcular-hora-aula-professor-22">Perguntas Frequentes (FAQ)</h2>
        {ptCalcularHoraAulaProfessorFaqs.map((item, idx) => (
          <div key={idx} className="calcular-hora-aula-professor-23">
            <h3 className="calcular-hora-aula-professor-24">
              <button
                type="button"
                className="calcular-hora-aula-professor-25"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="calcular-hora-aula-professor-26">
                <p style={{ margin: 0 }}>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
