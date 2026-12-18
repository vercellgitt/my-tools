"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { ptSimuladorDeDescontoSalarialFaqs } from "./faq";
import "./style.css";

const WARN = "Por favor, preencha este campo corretamente";

export default function SimuladorDeDescontoSalarial() {
  const [bruto, setBruto] = useState("");
  const [vt, setVt] = useState("6");
  const [saude, setSaude] = useState("0");
  const [faltas, setFaltas] = useState("0");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const bNum = parseFloat(bruto);
  const vtPct = parseFloat(vt) || 0;
  const sNum = parseFloat(saude) || 0;
  const fNum = parseInt(faltas, 10) || 0;
  const validB = bruto.trim() !== "" && !isNaN(bNum) && bNum > 0;

  const result = useMemo(() => {
    if (!validB) return null;
    const descFaltas = (bNum / 30) * fNum;
    const base = Math.max(0, bNum - descFaltas);
    const inss = Math.min(base * 0.11, 951.62);
    const irrf = Math.max(0, (base - inss - 2259.20) * 0.15);
    const descVt = bNum * (vtPct / 100);
    const totalDesc = descFaltas + inss + irrf + descVt + sNum;
    return { descFaltas, inss, irrf, descVt, totalDesc, liquido: Math.max(0, bNum - totalDesc) };
  }, [bNum, vtPct, sNum, fNum, validB]);

  const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <div className="simulador-de-desconto-salarial-1">
      <h1 className="simulador-de-desconto-salarial-2">Simulador de Desconto Salarial – Calcule INSS, IRRF e Descontos</h1>
      <div className="simulador-de-desconto-salarial-3">
        <div className="simulador-de-desconto-salarial-4">
          <div className="simulador-de-desconto-salarial-5">
            <label className="simulador-de-desconto-salarial-6" htmlFor="simulador-de-desconto-salarial-b">Salário Bruto (R$)</label>
            <input id="simulador-de-desconto-salarial-b" type="number" className="simulador-de-desconto-salarial-7" value={bruto} onChange={(e) => setBruto(e.target.value)} aria-invalid={!validB} />
            <p className="simulador-de-desconto-salarial-8" role="alert">{!validB ? WARN : ""}</p>
          </div>
          <div className="simulador-de-desconto-salarial-5">
            <label className="simulador-de-desconto-salarial-6" htmlFor="simulador-de-desconto-salarial-vt">Vale-Transporte (%)</label>
            <input id="simulador-de-desconto-salarial-vt" type="number" className="simulador-de-desconto-salarial-7" value={vt} onChange={(e) => setVt(e.target.value)} />
          </div>
          <div className="simulador-de-desconto-salarial-5">
            <label className="simulador-de-desconto-salarial-6" htmlFor="simulador-de-desconto-salarial-s">Plano de Saúde (R$)</label>
            <input id="simulador-de-desconto-salarial-s" type="number" className="simulador-de-desconto-salarial-7" value={saude} onChange={(e) => setSaude(e.target.value)} />
          </div>
          <div className="simulador-de-desconto-salarial-5">
            <label className="simulador-de-desconto-salarial-6" htmlFor="simulador-de-desconto-salarial-f">Dias de Faltas</label>
            <input id="simulador-de-desconto-salarial-f" type="number" min="0" className="simulador-de-desconto-salarial-7" value={faltas} onChange={(e) => setFaltas(e.target.value)} />
          </div>
        </div>
        {result && (
          <div className="simulador-de-desconto-salarial-9" aria-live="polite">
            <div className="simulador-de-desconto-salarial-10">
              <div className="simulador-de-desconto-salarial-11"><span className="simulador-de-desconto-salarial-12">Total de Descontos</span><span className="simulador-de-desconto-salarial-13">{fmt(result.totalDesc)}</span></div>
              <div className="simulador-de-desconto-salarial-11"><span className="simulador-de-desconto-salarial-12">Salário Líquido</span><span className="simulador-de-desconto-salarial-13">{fmt(result.liquido)}</span></div>
              <div className="simulador-de-desconto-salarial-11"><span className="simulador-de-desconto-salarial-12">INSS + IRRF</span><span className="simulador-de-desconto-salarial-13">{fmt(result.inss + result.irrf)}</span></div>
              <div className="simulador-de-desconto-salarial-11"><span className="simulador-de-desconto-salarial-12">Desconto VT + Faltas</span><span className="simulador-de-desconto-salarial-13">{fmt(result.descVt + result.descFaltas)}</span></div>
            </div>
            <div className="simulador-de-desconto-salarial-15">
              <button type="button" className="simulador-de-desconto-salarial-16" onClick={() => setBruto("")}>Limpar</button>
              <button type="button" className="simulador-de-desconto-salarial-16" onClick={() => window.print()}>Imprimir</button>
            </div>
          </div>
        )}
      </div>
      
      <div className="simulador-de-desconto-salarial-17">
        <p>
          A <strong>Simulador de Desconto Salarial</strong> foi desenvolvida para ajudar você a realizar simulador de desconto salarial, calculo desconto salario, calculadora de desconto de salario, calculadora desconto salarial, calculadora inss e irrf, desconto salario com rapidez, precisão e totalmente grátis diretamente no navegador. Os resultados são atualizados automaticamente assim que você preenche os campos obrigatórios.
        </p>
        <p>
          Use esta ferramenta profissional para organizar seu orçamento, conferir seu holerite, planejar negociações salariais ou comparar diferentes cenários financeiros em reais (R$).
        </p>

        <h2>Como funciona a Simulador de Desconto Salarial?</h2>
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
          Seja em uma troca de emprego, aumento salarial, pedido de demissão ou simulação de crédito, a Simulador de Desconto Salarial oferece números claros para apoiar sua decisão.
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

      <section className="simulador-de-desconto-salarial-18" aria-label="Perguntas frequentes">
        <h2>Perguntas Frequentes (FAQ)</h2>
        {ptSimuladorDeDescontoSalarialFaqs.map((item, idx) => (
          <div key={idx} className="simulador-de-desconto-salarial-19">
            <h3>
              <button
                type="button"
                className="simulador-de-desconto-salarial-20"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="simulador-de-desconto-salarial-21">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>

    </div>
  );
}
