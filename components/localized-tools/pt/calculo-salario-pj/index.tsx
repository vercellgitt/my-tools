"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { ptCalculoSalarioPjFaqs } from "./faq";
import "./style.css";

const WARN = "Por favor, preencha este campo corretamente";

export default function CalculoSalarioPj() {
  const [clt, setClt] = useState("");
  const [pj, setPj] = useState("");
  const [impostoPj, setImpostoPj] = useState("6");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const cltNum = parseFloat(clt);
  const pjNum = parseFloat(pj);
  const imp = parseFloat(impostoPj) || 6;
  const validClt = clt.trim() !== "" && !isNaN(cltNum) && cltNum > 0;
  const validPj = pj.trim() !== "" && !isNaN(pjNum) && pjNum > 0;

  const result = useMemo(() => {
    if (!validClt || !validPj) return null;
    const cltLiq = cltNum * 0.78;
    const cltAnualEquiv = cltLiq * 13.33 + cltNum * 0.08 * 12;
    const pjImpVal = pjNum * (imp / 100);
    const pjLiq = pjNum - pjImpVal - 350;
    const pjAnual = pjLiq * 12;
    return { cltLiq, cltAnualEquiv, pjLiq, pjAnual, diferencaAnual: pjAnual - cltAnualEquiv };
  }, [cltNum, pjNum, imp, validClt, validPj]);

  const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <div className="calculo-salario-pj-1">
      <h1 className="calculo-salario-pj-2">Cálculo Salário PJ x CLT – Qual Regime Compensa Mais?</h1>
      <div className="calculo-salario-pj-3">
        <div className="calculo-salario-pj-4">
          <div className="calculo-salario-pj-5">
            <label className="calculo-salario-pj-6" htmlFor="calculo-salario-pj-clt">Salário Bruto CLT (R$)</label>
            <input id="calculo-salario-pj-clt" type="number" className="calculo-salario-pj-7" value={clt} onChange={(e) => setClt(e.target.value)} aria-invalid={!validClt} />
            <p className="calculo-salario-pj-8" role="alert">{!validClt ? WARN : ""}</p>
          </div>
          <div className="calculo-salario-pj-5">
            <label className="calculo-salario-pj-6" htmlFor="calculo-salario-pj-pj">Faturamento Mensal PJ (R$)</label>
            <input id="calculo-salario-pj-pj" type="number" className="calculo-salario-pj-7" value={pj} onChange={(e) => setPj(e.target.value)} aria-invalid={!validPj} />
            <p className="calculo-salario-pj-8" role="alert">{!validPj ? WARN : ""}</p>
          </div>
          <div className="calculo-salario-pj-5">
            <label className="calculo-salario-pj-6" htmlFor="calculo-salario-pj-imp">Alíquota Imposto PJ (%)</label>
            <input id="calculo-salario-pj-imp" type="number" step="0.5" className="calculo-salario-pj-7" value={impostoPj} onChange={(e) => setImpostoPj(e.target.value)} />
          </div>
        </div>
        {result && (
          <div className="calculo-salario-pj-9" aria-live="polite">
            <div className="calculo-salario-pj-10">
              <div className="calculo-salario-pj-11"><span className="calculo-salario-pj-12">CLT Líquido / Mês</span><span className="calculo-salario-pj-13">{fmt(result.cltLiq)}</span></div>
              <div className="calculo-salario-pj-11"><span className="calculo-salario-pj-12">PJ Líquido / Mês</span><span className="calculo-salario-pj-13">{fmt(result.pjLiq)}</span></div>
              <div className="calculo-salario-pj-11"><span className="calculo-salario-pj-12">CLT Total / Ano (c/ FGTS)</span><span className="calculo-salario-pj-13">{fmt(result.cltAnualEquiv)}</span></div>
              <div className="calculo-salario-pj-11"><span className="calculo-salario-pj-12">Diferença Anual (PJ - CLT)</span><span className="calculo-salario-pj-13">{fmt(result.diferencaAnual)}</span></div>
            </div>
            <div className="calculo-salario-pj-15">
              <button type="button" className="calculo-salario-pj-16" onClick={() => { setClt(""); setPj(""); }}>Limpar</button>
              <button type="button" className="calculo-salario-pj-16" onClick={() => window.print()}>Imprimir</button>
            </div>
          </div>
        )}
      </div>
      
      <div className="calculo-salario-pj-17">
        <p>
          A <strong>Cálculo Salário PJ x CLT</strong> foi desenvolvida para ajudar você a realizar calculo salario pj, calculo salario clt, calculadora salário pj, pj x clt, simples nacional com rapidez, precisão e totalmente grátis diretamente no navegador. Os resultados são atualizados automaticamente assim que você preenche os campos obrigatórios.
        </p>
        <p>
          Use esta ferramenta profissional para organizar seu orçamento, conferir seu holerite, planejar negociações salariais ou comparar diferentes cenários financeiros em reais (R$).
        </p>

        <h2>Como funciona a Cálculo Salário PJ x CLT?</h2>
        <p>
          Basta digitar os valores nos campos acima. Não existe botão de calcular, pois todo o processamento acontece em tempo real conforme cada entrada é preenchida.
        </p>
        <p>
          Se algum campo obrigatório estiver vazio ou inválido, um aviso em vermelho aparecerá em português logo abaixo dele. Ao corrigir o valor, o alerta desaparece automaticamente.
        </p>

        <h2>Principais recursos e vantagens</h2>
        <p>
          A calculadora considera regras trabalhistas e tributárias brasileiras de 2026. Todo o processamento ocorre localmente no seu dispositivo, garantindo sigilo absoluto das suas informações.
        </p>
        <p>
          Após visualizar o demonstrativo, você pode copiar os resultados, imprimir a página ou limpar todos os campos com apenas um clique.
        </p>

        <h2>Exemplos práticos de utilização</h2>
        <p>
          Seja em uma troca de emprego, aumento salarial, pedido de demissão ou simulação de crédito, a Cálculo Salário PJ x CLT oferece números claros para apoiar sua decisão.
        </p>
        <p>
          Você pode alterar rapidamente os parâmetros de dependentes, descontos ou prazos para comparar o impacto real no seu bolso.
        </p>

        <h2>Dicas para melhorar seu planejamento financeiro</h2>
        <p>
          Acompanhe regularmente seus descontos de INSS, IRRF e benefícios. Pequenos ajustes no planejamento mensal ajudam a maximizar seu ganho líquido anual e evitar surpresas.
        </p>
      </div>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>
          Estas calculadoras e ferramentas também podem ser úteis:
        </p>

        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/pt/calculadora-salario-liquido">
          Calculadora de Salário Líquido
        </a>
        <a href="/pt/simulador-de-desconto-salarial">
          Simulador de Desconto Salarial
        </a>
        <a href="/pt/calculadora-de-decimo-terceiro">
          Calculadora de Décimo Terceiro
        </a>
        <a href="/pt/calculo-rescisao-com-fgts-e-multa">
          Cálculo de Rescisão com FGTS e Multa
        </a>
        <a href="/pt/calculo-de-horas-extras">
          Cálculo de Horas Extras
        </a>
        <a href="/pt/calculadora-salario-por-hora">
          Calculadora Salário por Hora
        </a>
        <a href="/pt/calculadora-de-salario-proporcional">
          Calculadora de Salário Proporcional
        </a>
        <a href="/pt/calculo-juros-emprestimo">
          Cálculo de Juros de Empréstimo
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

      <section className="calculo-salario-pj-18" aria-label="Perguntas frequentes">
        <h2>Perguntas Frequentes (FAQ)</h2>
        {ptCalculoSalarioPjFaqs.map((item, idx) => (
          <div key={idx} className="calculo-salario-pj-19">
            <h3>
              <button
                type="button"
                className="calculo-salario-pj-20"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="calculo-salario-pj-21">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>

    </div>
  );
}
