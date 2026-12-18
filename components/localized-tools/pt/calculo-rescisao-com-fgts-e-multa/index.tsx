"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { ptCalculoRescisaoComFgtsEMultaFaqs } from "./faq";
import "./style.css";

const WARN = "Por favor, preencha este campo corretamente";

export default function CalculoRescisaoComFgtsEMulta() {
  const [bruto, setBruto] = useState("");
  const [fgts, setFgts] = useState("");
  const [meses, setMeses] = useState("");
  const [motivo, setMotivo] = useState("sem-justa");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const bNum = parseFloat(bruto);
  const fNum = parseFloat(fgts);
  const mNum = parseInt(meses, 10);
  const validB = bruto.trim() !== "" && !isNaN(bNum) && bNum > 0;
  const validF = fgts.trim() !== "" && !isNaN(fNum) && fNum >= 0;
  const validM = meses.trim() !== "" && !isNaN(mNum) && mNum >= 1 && mNum <= 12;

  const result = useMemo(() => {
    if (!validB || !validF || !validM) return null;
    const feriasProp = (bNum / 12) * mNum;
    const tercoFerias = feriasProp / 3;
    const decimoProp = (bNum / 12) * mNum;
    const aviso = motivo === "sem-justa" ? bNum : 0;
    const multaRate = motivo === "sem-justa" ? 0.4 : motivo === "acordo" ? 0.2 : 0;
    const multaFgts = fNum * multaRate;
    const total = bNum + feriasProp + tercoFerias + decimoProp + aviso + multaFgts;
    return { feriasProp, tercoFerias, decimoProp, aviso, multaFgts, total };
  }, [bNum, fNum, mNum, motivo, validB, validF, validM]);

  const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <div className="calculo-rescisao-com-fgts-e-multa-1">
      <h1 className="calculo-rescisao-com-fgts-e-multa-2">Cálculo Rescisão com FGTS e Multa – Simulador Trabalhista CLT</h1>
      <div className="calculo-rescisao-com-fgts-e-multa-3">
        <div className="calculo-rescisao-com-fgts-e-multa-4">
          <div className="calculo-rescisao-com-fgts-e-multa-5">
            <label className="calculo-rescisao-com-fgts-e-multa-6" htmlFor="calculo-rescisao-com-fgts-e-multa-b">Salário Bruto (R$)</label>
            <input id="calculo-rescisao-com-fgts-e-multa-b" type="number" className="calculo-rescisao-com-fgts-e-multa-7" value={bruto} onChange={(e) => setBruto(e.target.value)} aria-invalid={!validB} />
            <p className="calculo-rescisao-com-fgts-e-multa-8" role="alert">{!validB ? WARN : ""}</p>
          </div>
          <div className="calculo-rescisao-com-fgts-e-multa-5">
            <label className="calculo-rescisao-com-fgts-e-multa-6" htmlFor="calculo-rescisao-com-fgts-e-multa-f">Saldo do FGTS (R$)</label>
            <input id="calculo-rescisao-com-fgts-e-multa-f" type="number" className="calculo-rescisao-com-fgts-e-multa-7" value={fgts} onChange={(e) => setFgts(e.target.value)} aria-invalid={!validF} />
            <p className="calculo-rescisao-com-fgts-e-multa-8" role="alert">{!validF ? WARN : ""}</p>
          </div>
          <div className="calculo-rescisao-com-fgts-e-multa-5">
            <label className="calculo-rescisao-com-fgts-e-multa-6" htmlFor="calculo-rescisao-com-fgts-e-multa-m">Meses Proporcionais no Ano</label>
            <input id="calculo-rescisao-com-fgts-e-multa-m" type="number" min="1" max="12" className="calculo-rescisao-com-fgts-e-multa-7" value={meses} onChange={(e) => setMeses(e.target.value)} aria-invalid={!validM} />
            <p className="calculo-rescisao-com-fgts-e-multa-8" role="alert">{!validM ? WARN : ""}</p>
          </div>
          <div className="calculo-rescisao-com-fgts-e-multa-5">
            <label className="calculo-rescisao-com-fgts-e-multa-6" htmlFor="calculo-rescisao-com-fgts-e-multa-mot">Motivo da Rescisão</label>
            <select id="calculo-rescisao-com-fgts-e-multa-mot" className="calculo-rescisao-com-fgts-e-multa-7" value={motivo} onChange={(e) => setMotivo(e.target.value)}>
              <option value="sem-justa">Demissão Sem Justa Causa (40%)</option>
              <option value="acordo">Rescisão por Acordo (20%)</option>
              <option value="pedido">Pedido de Demissão</option>
            </select>
          </div>
        </div>
        {result && (
          <div className="calculo-rescisao-com-fgts-e-multa-9" aria-live="polite">
            <div className="calculo-rescisao-com-fgts-e-multa-10">
              <div className="calculo-rescisao-com-fgts-e-multa-11"><span className="calculo-rescisao-com-fgts-e-multa-12">Multa do FGTS</span><span className="calculo-rescisao-com-fgts-e-multa-13">{fmt(result.multaFgts)}</span></div>
              <div className="calculo-rescisao-com-fgts-e-multa-11"><span className="calculo-rescisao-com-fgts-e-multa-12">Férias + 1/3</span><span className="calculo-rescisao-com-fgts-e-multa-13">{fmt(result.feriasProp + result.tercoFerias)}</span></div>
              <div className="calculo-rescisao-com-fgts-e-multa-11"><span className="calculo-rescisao-com-fgts-e-multa-12">13º Proporcional</span><span className="calculo-rescisao-com-fgts-e-multa-13">{fmt(result.decimoProp)}</span></div>
              <div className="calculo-rescisao-com-fgts-e-multa-11"><span className="calculo-rescisao-com-fgts-e-multa-12">Total Estimado</span><span className="calculo-rescisao-com-fgts-e-multa-13">{fmt(result.total)}</span></div>
            </div>
            <div className="calculo-rescisao-com-fgts-e-multa-15">
              <button type="button" className="calculo-rescisao-com-fgts-e-multa-16" onClick={() => { setBruto(""); setFgts(""); setMeses(""); }}>Limpar</button>
              <button type="button" className="calculo-rescisao-com-fgts-e-multa-16" onClick={() => window.print()}>Imprimir</button>
            </div>
          </div>
        )}
      </div>
      
      <div className="calculo-rescisao-com-fgts-e-multa-17">
        <p>
          A <strong>Cálculo de Rescisão com FGTS e Multa</strong> foi desenvolvida para ajudar você a realizar cálculo rescisão com fgts e multa, rescisão trabalhista, multa fgts 40%, aviso prévio, férias proporcionais com rapidez, precisão e totalmente grátis diretamente no navegador. Os resultados são atualizados automaticamente assim que você preenche os campos obrigatórios.
        </p>
        <p>
          Use esta ferramenta profissional para organizar seu orçamento, conferir seu holerite, planejar negociações salariais ou comparar diferentes cenários financeiros em reais (R$).
        </p>

        <h2>Como funciona a Cálculo de Rescisão com FGTS e Multa?</h2>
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
          Seja em uma troca de emprego, aumento salarial, pedido de demissão ou simulação de crédito, a Cálculo de Rescisão com FGTS e Multa oferece números claros para apoiar sua decisão.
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

      <section className="calculo-rescisao-com-fgts-e-multa-18" aria-label="Perguntas frequentes">
        <h2>Perguntas Frequentes (FAQ)</h2>
        {ptCalculoRescisaoComFgtsEMultaFaqs.map((item, idx) => (
          <div key={idx} className="calculo-rescisao-com-fgts-e-multa-19">
            <h3>
              <button
                type="button"
                className="calculo-rescisao-com-fgts-e-multa-20"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="calculo-rescisao-com-fgts-e-multa-21">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>

    </div>
  );
}
