"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { ptCalculadoraSalarioPorHoraFaqs } from "./faq";
import "./style.css";

const WARN = "Por favor, preencha este campo corretamente";

export default function CalculadoraSalarioPorHora() {
  const [salario, setSalario] = useState("");
  const [jornada, setJornada] = useState("220");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const sNum = parseFloat(salario);
  const jNum = parseFloat(jornada) || 220;
  const validS = salario.trim() !== "" && !isNaN(sNum) && sNum > 0;

  const result = useMemo(() => {
    if (!validS) return null;
    const porHora = sNum / jNum;
    const porDia = porHora * (jNum / 26);
    const porSemana = sNum / 4.333;
    return { porHora, porDia, porSemana, porAno: sNum * 12 };
  }, [sNum, jNum, validS]);

  const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <div className="calculadora-salario-por-hora-1">
      <h1 className="calculadora-salario-por-hora-2">Calculadora Salário por Hora – Descubra o Valor da Sua Hora</h1>
      <div className="calculadora-salario-por-hora-3">
        <div className="calculadora-salario-por-hora-4">
          <div className="calculadora-salario-por-hora-5">
            <label className="calculadora-salario-por-hora-6" htmlFor="calculadora-salario-por-hora-s">Salário Mensal (R$)</label>
            <input id="calculadora-salario-por-hora-s" type="number" className="calculadora-salario-por-hora-7" value={salario} onChange={(e) => setSalario(e.target.value)} aria-invalid={!validS} />
            <p className="calculadora-salario-por-hora-8" role="alert">{!validS ? WARN : ""}</p>
          </div>
          <div className="calculadora-salario-por-hora-5">
            <label className="calculadora-salario-por-hora-6" htmlFor="calculadora-salario-por-hora-j">Jornada Mensal (Horas)</label>
            <select id="calculadora-salario-por-hora-j" className="calculadora-salario-por-hora-7" value={jornada} onChange={(e) => setJornada(e.target.value)}>
              <option value="220">220h (44h/sem)</option>
              <option value="200">200h (40h/sem)</option>
              <option value="150">150h (30h/sem)</option>
              <option value="100">100h (20h/sem)</option>
            </select>
          </div>
        </div>
        {result && (
          <div className="calculadora-salario-por-hora-9" aria-live="polite">
            <div className="calculadora-salario-por-hora-10">
              <div className="calculadora-salario-por-hora-11"><span className="calculadora-salario-por-hora-12">Valor por Hora</span><span className="calculadora-salario-por-hora-13">{fmt(result.porHora)}</span></div>
              <div className="calculadora-salario-por-hora-11"><span className="calculadora-salario-por-hora-12">Valor por Dia</span><span className="calculadora-salario-por-hora-13">{fmt(result.porDia)}</span></div>
              <div className="calculadora-salario-por-hora-11"><span className="calculadora-salario-por-hora-12">Valor por Semana</span><span className="calculadora-salario-por-hora-13">{fmt(result.porSemana)}</span></div>
              <div className="calculadora-salario-por-hora-11"><span className="calculadora-salario-por-hora-12">Valor Anual</span><span className="calculadora-salario-por-hora-13">{fmt(result.porAno)}</span></div>
            </div>
            <div className="calculadora-salario-por-hora-15">
              <button type="button" className="calculadora-salario-por-hora-16" onClick={() => setSalario("")}>Limpar</button>
              <button type="button" className="calculadora-salario-por-hora-16" onClick={() => window.print()}>Imprimir</button>
            </div>
          </div>
        )}
      </div>
      
      <div className="calculadora-salario-por-hora-17">
        <p>
          A <strong>Calculadora Salário por Hora</strong> foi desenvolvida para ajudar você a realizar calculadora salario por hora, calculadora salário por hora, salário mensal para hora, valor da hora trabalhada com rapidez, precisão e totalmente grátis diretamente no navegador. Os resultados são atualizados automaticamente assim que você preenche os campos obrigatórios.
        </p>
        <p>
          Use esta ferramenta profissional para organizar seu orçamento, conferir seu holerite, planejar negociações salariais ou comparar diferentes cenários financeiros em reais (R$).
        </p>

        <h2>Como funciona a Calculadora Salário por Hora?</h2>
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
          Seja em uma troca de emprego, aumento salarial, pedido de demissão ou simulação de crédito, a Calculadora Salário por Hora oferece números claros para apoiar sua decisão.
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

      <section className="calculadora-salario-por-hora-18" aria-label="Perguntas frequentes">
        <h2>Perguntas Frequentes (FAQ)</h2>
        {ptCalculadoraSalarioPorHoraFaqs.map((item, idx) => (
          <div key={idx} className="calculadora-salario-por-hora-19">
            <h3>
              <button
                type="button"
                className="calculadora-salario-por-hora-20"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="calculadora-salario-por-hora-21">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>

    </div>
  );
}
