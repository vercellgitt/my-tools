"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { ptHorasExtrasCalculadoraOnlineFaqs } from "./faq";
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
  const [he50, setHe50] = useState("");
  const [he100, setHe100] = useState("");
  const [dependents, setDependents] = useState("0");

  const salN = parseFloat(salary.replace(",", "."));
  const hrsN = parseFloat(monthlyHours.replace(",", "."));
  const h50N = parseFloat(he50.replace(",", "."));
  const h100N = parseFloat(he100.replace(",", "."));
  const depN = parseInt(dependents || "0", 10);

  const salErr = !salary.trim() || isNaN(salN) || salN <= 0 ? "Por favor, preencha seu input corretamente." : "";
  const hrsErr = !monthlyHours.trim() || isNaN(hrsN) || hrsN <= 0 ? "Por favor, preencha seu input corretamente." : "";
  const h50Err = !he50.trim() || isNaN(h50N) || h50N < 0 ? "Por favor, preencha seu input corretamente." : "";
  const h100Err = !he100.trim() || isNaN(h100N) || h100N < 0 ? "Por favor, preencha seu input corretamente." : "";
  const isValid = !salErr && !hrsErr && !h50Err && !h100Err;

  const baseHour = isValid ? salN / hrsN : 0;
  const val50 = isValid ? baseHour * 1.5 * h50N : 0;
  const val100 = isValid ? baseHour * 2.0 * h100N : 0;
  const totalHE = val50 + val100;
  const gross = isValid ? salN + totalHE : 0;
  const inss = isValid ? calcINSS(gross) : 0;
  const irrfBase = isValid ? Math.max(0, gross - inss - (isNaN(depN) ? 0 : depN) * 189.59) : 0;
  const irrf = isValid ? calcIRRF(irrfBase) : 0;
  const net = isValid ? gross - inss - irrf : 0;

  const handleReset = () => { setSalary(""); setMonthlyHours(""); setHe50(""); setHe100(""); setDependents("0"); setCopied(false); };
  const summaryText = isValid ? `Hora Extra Total: ${fmtBRL(totalHE)} | Bruto: ${fmtBRL(gross)} | INSS: ${fmtBRL(inss)} | IRRF: ${fmtBRL(irrf)} | Líquido: ${fmtBRL(net)}` : "";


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
    <div className="horas-extras-calculadora-online-1">
      <h1 className="horas-extras-calculadora-online-2">Horas Extras Calculadora Online – Salário Líquido com Hora Extra</h1>

      <section className="horas-extras-calculadora-online-3" aria-label="Horas Extras Calculadora Online">

        <div className="horas-extras-calculadora-online-4">
          <div className="horas-extras-calculadora-online-5">
            <label htmlFor="horas-extras-calculadora-online-sal" className="horas-extras-calculadora-online-6">Salário Base Mensal (R$)</label>
            <input id="horas-extras-calculadora-online-sal" type="number" inputMode="decimal" className="horas-extras-calculadora-online-7" value={salary} onChange={(e) => setSalary(e.target.value)} placeholder="Ex.: 3000" aria-invalid={Boolean(salErr)} />
            {salErr && <p className="horas-extras-calculadora-online-8" role="alert">{salErr}</p>}
          </div>
          <div className="horas-extras-calculadora-online-5">
            <label htmlFor="horas-extras-calculadora-online-hrs" className="horas-extras-calculadora-online-6">Jornada Mensal (horas)</label>
            <input id="horas-extras-calculadora-online-hrs" type="number" inputMode="decimal" className="horas-extras-calculadora-online-7" value={monthlyHours} onChange={(e) => setMonthlyHours(e.target.value)} placeholder="Ex.: 220" aria-invalid={Boolean(hrsErr)} />
            <div className="horas-extras-calculadora-online-9">
              {[220, 200, 180].map((h) => (<button key={h} type="button" className="horas-extras-calculadora-online-10" onClick={() => setMonthlyHours(String(h))}>{h}h</button>))}
            </div>
            {hrsErr && <p className="horas-extras-calculadora-online-8" role="alert">{hrsErr}</p>}
          </div>
          <div className="horas-extras-calculadora-online-5">
            <label htmlFor="horas-extras-calculadora-online-h50" className="horas-extras-calculadora-online-6">Horas Extras 50% (dias úteis)</label>
            <input id="horas-extras-calculadora-online-h50" type="number" inputMode="decimal" min="0" className="horas-extras-calculadora-online-7" value={he50} onChange={(e) => setHe50(e.target.value)} placeholder="Ex.: 10" aria-invalid={Boolean(h50Err)} />
            {h50Err && <p className="horas-extras-calculadora-online-8" role="alert">{h50Err}</p>}
          </div>
          <div className="horas-extras-calculadora-online-5">
            <label htmlFor="horas-extras-calculadora-online-h100" className="horas-extras-calculadora-online-6">Horas Extras 100% (domingos/feriados)</label>
            <input id="horas-extras-calculadora-online-h100" type="number" inputMode="decimal" min="0" className="horas-extras-calculadora-online-7" value={he100} onChange={(e) => setHe100(e.target.value)} placeholder="Ex.: 4" aria-invalid={Boolean(h100Err)} />
            {h100Err && <p className="horas-extras-calculadora-online-8" role="alert">{h100Err}</p>}
          </div>
          <div className="horas-extras-calculadora-online-5">
            <label htmlFor="horas-extras-calculadora-online-dep" className="horas-extras-calculadora-online-6">Dependentes (IRRF)</label>
            <input id="horas-extras-calculadora-online-dep" type="number" inputMode="numeric" min="0" className="horas-extras-calculadora-online-7" value={dependents} onChange={(e) => setDependents(e.target.value)} placeholder="Ex.: 0" />
          </div>
        </div>


        {isValid && (
          <div className="horas-extras-calculadora-online-11" aria-live="polite">
            <p className="horas-extras-calculadora-online-12">Resultado Calculado Automaticamente</p>
            <div className="horas-extras-calculadora-online-13">

            <div className="horas-extras-calculadora-online-14"><span className="horas-extras-calculadora-online-15">Valor Hora Extra 50%</span><span className="horas-extras-calculadora-online-16">{fmtBRL(val50)}</span></div>
            <div className="horas-extras-calculadora-online-14"><span className="horas-extras-calculadora-online-15">Valor Hora Extra 100%</span><span className="horas-extras-calculadora-online-16">{fmtBRL(val100)}</span></div>
            <div className="horas-extras-calculadora-online-14"><span className="horas-extras-calculadora-online-15">Total de Horas Extras</span><span className="horas-extras-calculadora-online-16">{fmtBRL(totalHE)}</span></div>
            <div className="horas-extras-calculadora-online-14"><span className="horas-extras-calculadora-online-15">Salário Bruto Total</span><span className="horas-extras-calculadora-online-16">{fmtBRL(gross)}</span></div>
            <div className="horas-extras-calculadora-online-14"><span className="horas-extras-calculadora-online-15">INSS + IRRF Estimado</span><span className="horas-extras-calculadora-online-16">{fmtBRL(inss + irrf)}</span></div>
            <div className="horas-extras-calculadora-online-14"><span className="horas-extras-calculadora-online-15">Salário Líquido Estimado</span><span className="horas-extras-calculadora-online-16">{fmtBRL(net)}</span></div>

            </div>
            <div className="horas-extras-calculadora-online-17">
              <button type="button" className="horas-extras-calculadora-online-18" onClick={handleCopy}>
                {copied ? "Copiado!" : "Copiar Resultado"}
              </button>
              <button type="button" className="horas-extras-calculadora-online-19" onClick={handlePrint}>
                Imprimir
              </button>
              <button type="button" className="horas-extras-calculadora-online-19" onClick={handleReset}>
                Limpar
              </button>
            </div>
          </div>
        )}
      </section>

      <article className="horas-extras-calculadora-online-20">
        <p>
          A ferramenta <strong>Horas Extras Calculadora Online</strong> foi desenvolvida para oferecer precisão imediata, rapidez e facilidade para quem precisa consultar valores trabalhistas com base na CLT. Se você busca horas extras calculadora online, calculadora de salario liquido com hora extra, calculadora salario com hora extra, calculadora salario liquido com hora extra, calcular salário com hora extra, esta calculadora realiza todos os cálculos automaticamente no navegador, sem botões complicados e com carregamento em menos de um segundo.
        </p>
        <p>
          Basta preencher os campos obrigatórios acima para visualizar os resultados atualizados em tempo real. Caso algum campo fique vazio ou incompleto, o sistema exibe um aviso em vermelho em português logo abaixo do respectivo input para orientar o preenchimento correto.
        </p>

        <h2>Como usar a Horas Extras Calculadora Online passo a passo</h2>
        <p>
          Para obter uma simulação confiável com a <strong>Horas Extras Calculadora Online</strong>, digite apenas números positivos nos campos indicados, seguindo os valores do seu holerite ou contrato de trabalho. Os botões de atalho opcionais ajudam a aplicar padrões comuns da legislação brasileira com um único clique.
        </p>
        <p>
          Assim que todas as entradas obrigatórias estiverem válidas, o painel de resultados aparece automaticamente, permitindo copiar o resumo ou imprimir a página para conferência futura.
        </p>

        <h2>Principais recursos e diferenciais técnicos</h2>
        <p>
          Diferente de planilhas complexas, esta solução prioriza acessibilidade total, contraste nítido e privacidade: nenhum dado digitado é enviado a servidores externos. Termos pesquisados como calculo de salario com hora extra, calculo de salario liquido com hora extra estão contemplados na lógica e nas explicações práticas desta página.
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

      <section className="horas-extras-calculadora-online-21" aria-label="Perguntas Frequentes">
        <h2 className="horas-extras-calculadora-online-22">Perguntas Frequentes (FAQ)</h2>
        {ptHorasExtrasCalculadoraOnlineFaqs.map((item, idx) => (
          <div key={idx} className="horas-extras-calculadora-online-23">
            <h3 className="horas-extras-calculadora-online-24">
              <button
                type="button"
                className="horas-extras-calculadora-online-25"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="horas-extras-calculadora-online-26">
                <p style={{ margin: 0 }}>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
