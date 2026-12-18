"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { ptCalculadoraSalarioLiquidoFaqs } from "./faq";
import "./style.css";

const WARN = "Por favor, preencha este campo corretamente";

function calcINSS(bruto: number) {
  const brackets: [number, number][] = [
    [1518.00, 0.075],
    [2793.88, 0.09],
    [4190.83, 0.12],
    [8157.41, 0.14],
  ];
  let inss = 0;
  let prev = 0;
  for (const [limit, rate] of brackets) {
    if (bruto > prev) {
      const slice = Math.min(bruto, limit) - prev;
      inss += slice * rate;
      prev = limit;
    }
  }
  return inss;
}

function calcIRRF(base: number) {
  if (base <= 2259.20) return 0;
  if (base <= 2826.65) return base * 0.075 - 169.44;
  if (base <= 3751.05) return base * 0.15 - 381.44;
  if (base <= 4664.68) return base * 0.225 - 662.77;
  return base * 0.275 - 896.00;
}

export default function CalculadoraSalarioLiquido() {
  const [bruto, setBruto] = useState("");
  const [dependentes, setDependentes] = useState("0");
  const [pensao, setPensao] = useState("0");
  const [outros, setOutros] = useState("0");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const bNum = parseFloat(bruto);
  const dNum = parseInt(dependentes, 10) || 0;
  const pNum = parseFloat(pensao) || 0;
  const oNum = parseFloat(outros) || 0;
  const validB = bruto.trim() !== "" && !isNaN(bNum) && bNum > 0;

  const result = useMemo(() => {
    if (!validB) return null;
    const inss = calcINSS(bNum);
    const dedDep = dNum * 189.59;
    const baseIrrf = Math.max(0, bNum - inss - dedDep - pNum);
    const irrf = Math.max(0, calcIRRF(baseIrrf));
    const totalDesc = inss + irrf + pNum + oNum;
    const liquido = Math.max(0, bNum - totalDesc);
    return { bruto: bNum, inss, irrf, totalDesc, liquido, anual: liquido * 12 };
  }, [bNum, dNum, pNum, oNum, validB]);

  const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <div className="calculadora-salario-liquido-1">
      <h1 className="calculadora-salario-liquido-2">Calculadora de Salário Líquido – Cálculo Exato CLT 2026</h1>
      <div className="calculadora-salario-liquido-3">
        <div className="calculadora-salario-liquido-4">
          <div className="calculadora-salario-liquido-5">
            <label className="calculadora-salario-liquido-6" htmlFor="calculadora-salario-liquido-bruto">Salário Bruto (R$)</label>
            <input id="calculadora-salario-liquido-bruto" type="number" step="0.01" className="calculadora-salario-liquido-7" value={bruto} onChange={(e) => setBruto(e.target.value)} aria-invalid={!validB} />
            <p className="calculadora-salario-liquido-8" role="alert">{!validB ? WARN : ""}</p>
          </div>
          <div className="calculadora-salario-liquido-5">
            <label className="calculadora-salario-liquido-6" htmlFor="calculadora-salario-liquido-dep">Dependentes</label>
            <input id="calculadora-salario-liquido-dep" type="number" min="0" className="calculadora-salario-liquido-7" value={dependentes} onChange={(e) => setDependentes(e.target.value)} />
          </div>
          <div className="calculadora-salario-liquido-5">
            <label className="calculadora-salario-liquido-6" htmlFor="calculadora-salario-liquido-pen">Pensão Alimentícia (R$)</label>
            <input id="calculadora-salario-liquido-pen" type="number" step="0.01" className="calculadora-salario-liquido-7" value={pensao} onChange={(e) => setPensao(e.target.value)} />
          </div>
          <div className="calculadora-salario-liquido-5">
            <label className="calculadora-salario-liquido-6" htmlFor="calculadora-salario-liquido-out">Outros Descontos (R$)</label>
            <input id="calculadora-salario-liquido-out" type="number" step="0.01" className="calculadora-salario-liquido-7" value={outros} onChange={(e) => setOutros(e.target.value)} />
          </div>
        </div>
        {result && (
          <div className="calculadora-salario-liquido-9" aria-live="polite">
            <div className="calculadora-salario-liquido-10">
              <div className="calculadora-salario-liquido-11"><span className="calculadora-salario-liquido-12">Salário Líquido / Mês</span><span className="calculadora-salario-liquido-13">{fmt(result.liquido)}</span></div>
              <div className="calculadora-salario-liquido-11"><span className="calculadora-salario-liquido-12">Salário Líquido / Ano</span><span className="calculadora-salario-liquido-13">{fmt(result.anual)}</span></div>
              <div className="calculadora-salario-liquido-11"><span className="calculadora-salario-liquido-12">Desconto INSS</span><span className="calculadora-salario-liquido-13">{fmt(result.inss)}</span></div>
              <div className="calculadora-salario-liquido-11"><span className="calculadora-salario-liquido-12">Desconto IRRF</span><span className="calculadora-salario-liquido-13">{fmt(result.irrf)}</span></div>
            </div>
            <div className="calculadora-salario-liquido-15">
              <button type="button" className="calculadora-salario-liquido-16" onClick={() => { setBruto(""); setDependentes("0"); setPensao("0"); setOutros("0"); }}>Limpar</button>
              <button type="button" className="calculadora-salario-liquido-16" onClick={() => navigator.clipboard.writeText(`Salário Líquido: ${fmt(result.liquido)}`)}>Copiar</button>
              <button type="button" className="calculadora-salario-liquido-16" onClick={() => window.print()}>Imprimir</button>
            </div>
          </div>
        )}
      </div>
      
      <div className="calculadora-salario-liquido-17">
        <p>
          A <strong>Calculadora de Salário Líquido</strong> foi desenvolvida para ajudar você a realizar calculadora salario liquido, calculadora de salario, salario liquido, calculo de salario liquido, simulador salario liquido, salário bruto, calcular o salário liquido, calculo exato salario liquido com rapidez, precisão e totalmente grátis diretamente no navegador. Os resultados são atualizados automaticamente assim que você preenche os campos obrigatórios.
        </p>
        <p>
          Use esta ferramenta profissional para organizar seu orçamento, conferir seu holerite, planejar negociações salariais ou comparar diferentes cenários financeiros em reais (R$).
        </p>

        <h2>Como funciona a Calculadora de Salário Líquido?</h2>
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
          Seja em uma troca de emprego, aumento salarial, pedido de demissão ou simulação de crédito, a Calculadora de Salário Líquido oferece números claros para apoiar sua decisão.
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
        <a href="/pt/calculo-salario-pj">
          Cálculo Salário PJ x CLT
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

      <section className="calculadora-salario-liquido-18" aria-label="Perguntas frequentes">
        <h2>Perguntas Frequentes (FAQ)</h2>
        {ptCalculadoraSalarioLiquidoFaqs.map((item, idx) => (
          <div key={idx} className="calculadora-salario-liquido-19">
            <h3>
              <button
                type="button"
                className="calculadora-salario-liquido-20"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="calculadora-salario-liquido-21">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>

    </div>
  );
}
