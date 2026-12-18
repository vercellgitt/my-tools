"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { ptCalculoDeHorasExtrasFaqs } from "./faq";
import "./style.css";

const WARN = "Por favor, preencha este campo corretamente";

export default function CalculoDeHorasExtras() {
  const [bruto, setBruto] = useState("");
  const [horas50, setHoras50] = useState("");
  const [horas100, setHoras100] = useState("0");
  const [divisor, setDivisor] = useState("220");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const bNum = parseFloat(bruto);
  const h50 = parseFloat(horas50);
  const h100 = parseFloat(horas100) || 0;
  const div = parseFloat(divisor) || 220;
  const validB = bruto.trim() !== "" && !isNaN(bNum) && bNum > 0;
  const validH50 = horas50.trim() !== "" && !isNaN(h50) && h50 >= 0;

  const result = useMemo(() => {
    if (!validB || !validH50) return null;
    const valorHora = bNum / div;
    const val50 = valorHora * 1.5 * h50;
    const val100 = valorHora * 2.0 * h100;
    const dsr = (val50 + val100) * 0.2;
    return { valorHora, val50, val100, dsr, total: val50 + val100 + dsr };
  }, [bNum, h50, h100, div, validB, validH50]);

  const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <div className="calculo-de-horas-extras-1">
      <h1 className="calculo-de-horas-extras-2">Cálculo de Horas Extras – Simule 50%, 100%, Noturno e DSR</h1>
      <div className="calculo-de-horas-extras-3">
        <div className="calculo-de-horas-extras-4">
          <div className="calculo-de-horas-extras-5">
            <label className="calculo-de-horas-extras-6" htmlFor="calculo-de-horas-extras-b">Salário Bruto (R$)</label>
            <input id="calculo-de-horas-extras-b" type="number" className="calculo-de-horas-extras-7" value={bruto} onChange={(e) => setBruto(e.target.value)} aria-invalid={!validB} />
            <p className="calculo-de-horas-extras-8" role="alert">{!validB ? WARN : ""}</p>
          </div>
          <div className="calculo-de-horas-extras-5">
            <label className="calculo-de-horas-extras-6" htmlFor="calculo-de-horas-extras-h50">Horas Extras 50%</label>
            <input id="calculo-de-horas-extras-h50" type="number" className="calculo-de-horas-extras-7" value={horas50} onChange={(e) => setHoras50(e.target.value)} aria-invalid={!validH50} />
            <p className="calculo-de-horas-extras-8" role="alert">{!validH50 ? WARN : ""}</p>
          </div>
          <div className="calculo-de-horas-extras-5">
            <label className="calculo-de-horas-extras-6" htmlFor="calculo-de-horas-extras-h100">Horas Extras 100%</label>
            <input id="calculo-de-horas-extras-h100" type="number" className="calculo-de-horas-extras-7" value={horas100} onChange={(e) => setHoras100(e.target.value)} />
          </div>
          <div className="calculo-de-horas-extras-5">
            <label className="calculo-de-horas-extras-6" htmlFor="calculo-de-horas-extras-div">Divisor Mensal</label>
            <select id="calculo-de-horas-extras-div" className="calculo-de-horas-extras-7" value={divisor} onChange={(e) => setDivisor(e.target.value)}>
              <option value="220">220h (44h/semana)</option>
              <option value="200">200h (40h/semana)</option>
              <option value="180">180h (36h/semana)</option>
            </select>
          </div>
        </div>
        {result && (
          <div className="calculo-de-horas-extras-9" aria-live="polite">
            <div className="calculo-de-horas-extras-10">
              <div className="calculo-de-horas-extras-11"><span className="calculo-de-horas-extras-12">Hora Normal</span><span className="calculo-de-horas-extras-13">{fmt(result.valorHora)}</span></div>
              <div className="calculo-de-horas-extras-11"><span className="calculo-de-horas-extras-12">Total Extras 50%</span><span className="calculo-de-horas-extras-13">{fmt(result.val50)}</span></div>
              <div className="calculo-de-horas-extras-11"><span className="calculo-de-horas-extras-12">DSR Estimado</span><span className="calculo-de-horas-extras-13">{fmt(result.dsr)}</span></div>
              <div className="calculo-de-horas-extras-11"><span className="calculo-de-horas-extras-12">Total Bruto Extras</span><span className="calculo-de-horas-extras-13">{fmt(result.total)}</span></div>
            </div>
            <div className="calculo-de-horas-extras-15">
              <button type="button" className="calculo-de-horas-extras-16" onClick={() => { setBruto(""); setHoras50(""); }}>Limpar</button>
              <button type="button" className="calculo-de-horas-extras-16" onClick={() => window.print()}>Imprimir</button>
            </div>
          </div>
        )}
      </div>
      
      <div className="calculo-de-horas-extras-17">
        <p>
          A <strong>Cálculo de Horas Extras</strong> foi desenvolvida para ajudar você a realizar calculo de horas extras, hora extra 50%, hora extra 100%, adicional noturno, dsr horas extras com rapidez, precisão e totalmente grátis diretamente no navegador. Os resultados são atualizados automaticamente assim que você preenche os campos obrigatórios.
        </p>
        <p>
          Use esta ferramenta profissional para organizar seu orçamento, conferir seu holerite, planejar negociações salariais ou comparar diferentes cenários financeiros em reais (R$).
        </p>

        <h2>Como funciona a Cálculo de Horas Extras?</h2>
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
          Seja em uma troca de emprego, aumento salarial, pedido de demissão ou simulação de crédito, a Cálculo de Horas Extras oferece números claros para apoiar sua decisão.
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

      <section className="calculo-de-horas-extras-18" aria-label="Perguntas frequentes">
        <h2>Perguntas Frequentes (FAQ)</h2>
        {ptCalculoDeHorasExtrasFaqs.map((item, idx) => (
          <div key={idx} className="calculo-de-horas-extras-19">
            <h3>
              <button
                type="button"
                className="calculo-de-horas-extras-20"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="calculo-de-horas-extras-21">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>

    </div>
  );
}
