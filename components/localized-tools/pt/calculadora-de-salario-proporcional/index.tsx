"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { ptCalculadoraDeSalarioProporcionalFaqs } from "./faq";
import "./style.css";

const WARN = "Por favor, preencha este campo corretamente";

export default function CalculadoraDeSalarioProporcional() {
  const [bruto, setBruto] = useState("");
  const [dias, setDias] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const bNum = parseFloat(bruto);
  const dNum = parseInt(dias, 10);
  const validB = bruto.trim() !== "" && !isNaN(bNum) && bNum > 0;
  const validD = dias.trim() !== "" && !isNaN(dNum) && dNum >= 1 && dNum <= 30;

  const result = useMemo(() => {
    if (!validB || !validD) return null;
    const propBruto = (bNum / 30) * dNum;
    const inss = Math.min(propBruto * 0.09, 951.62);
    const propLiquido = Math.max(0, propBruto - inss);
    return { propBruto, inss, propLiquido, valorDia: bNum / 30 };
  }, [bNum, dNum, validB, validD]);

  const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <div className="calculadora-de-salario-proporcional-1">
      <h1 className="calculadora-de-salario-proporcional-2">Calculadora de Salário Proporcional aos Dias Trabalhados</h1>
      <div className="calculadora-de-salario-proporcional-3">
        <div className="calculadora-de-salario-proporcional-4">
          <div className="calculadora-de-salario-proporcional-5">
            <label className="calculadora-de-salario-proporcional-6" htmlFor="calculadora-de-salario-proporcional-b">Salário Mensal Bruto (R$)</label>
            <input id="calculadora-de-salario-proporcional-b" type="number" className="calculadora-de-salario-proporcional-7" value={bruto} onChange={(e) => setBruto(e.target.value)} aria-invalid={!validB} />
            <p className="calculadora-de-salario-proporcional-8" role="alert">{!validB ? WARN : ""}</p>
          </div>
          <div className="calculadora-de-salario-proporcional-5">
            <label className="calculadora-de-salario-proporcional-6" htmlFor="calculadora-de-salario-proporcional-d">Dias Trabalhados (1 a 30)</label>
            <input id="calculadora-de-salario-proporcional-d" type="number" min="1" max="30" className="calculadora-de-salario-proporcional-7" value={dias} onChange={(e) => setDias(e.target.value)} aria-invalid={!validD} />
            <p className="calculadora-de-salario-proporcional-8" role="alert">{!validD ? WARN : ""}</p>
          </div>
        </div>
        {result && (
          <div className="calculadora-de-salario-proporcional-9" aria-live="polite">
            <div className="calculadora-de-salario-proporcional-10">
              <div className="calculadora-de-salario-proporcional-11"><span className="calculadora-de-salario-proporcional-12">Salário Proporcional Bruto</span><span className="calculadora-de-salario-proporcional-13">{fmt(result.propBruto)}</span></div>
              <div className="calculadora-de-salario-proporcional-11"><span className="calculadora-de-salario-proporcional-12">INSS Estimado</span><span className="calculadora-de-salario-proporcional-13">{fmt(result.inss)}</span></div>
              <div className="calculadora-de-salario-proporcional-11"><span className="calculadora-de-salario-proporcional-12">Salário Proporcional Líquido</span><span className="calculadora-de-salario-proporcional-13">{fmt(result.propLiquido)}</span></div>
              <div className="calculadora-de-salario-proporcional-11"><span className="calculadora-de-salario-proporcional-12">Valor por Dia</span><span className="calculadora-de-salario-proporcional-13">{fmt(result.valorDia)}</span></div>
            </div>
            <div className="calculadora-de-salario-proporcional-15">
              <button type="button" className="calculadora-de-salario-proporcional-16" onClick={() => { setBruto(""); setDias(""); }}>Limpar</button>
              <button type="button" className="calculadora-de-salario-proporcional-16" onClick={() => window.print()}>Imprimir</button>
            </div>
          </div>
        )}
      </div>
      
      <div className="calculadora-de-salario-proporcional-17">
        <p>
          A <strong>Calculadora de Salário Proporcional</strong> foi desenvolvida para ajudar você a realizar calculadora de salário proporcional, calculadora dias trabalhados, calcular salário proporcional, calculadora salario por dias trabalhados com rapidez, precisão e totalmente grátis diretamente no navegador. Os resultados são atualizados automaticamente assim que você preenche os campos obrigatórios.
        </p>
        <p>
          Use esta ferramenta profissional para organizar seu orçamento, conferir seu holerite, planejar negociações salariais ou comparar diferentes cenários financeiros em reais (R$).
        </p>

        <h2>Como funciona a Calculadora de Salário Proporcional?</h2>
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
          Seja em uma troca de emprego, aumento salarial, pedido de demissão ou simulação de crédito, a Calculadora de Salário Proporcional oferece números claros para apoiar sua decisão.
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
        <a href="/pt/calculo-salario-pj">
          Cálculo Salário PJ x CLT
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

      <section className="calculadora-de-salario-proporcional-18" aria-label="Perguntas frequentes">
        <h2>Perguntas Frequentes (FAQ)</h2>
        {ptCalculadoraDeSalarioProporcionalFaqs.map((item, idx) => (
          <div key={idx} className="calculadora-de-salario-proporcional-19">
            <h3>
              <button
                type="button"
                className="calculadora-de-salario-proporcional-20"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="calculadora-de-salario-proporcional-21">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>

    </div>
  );
}
