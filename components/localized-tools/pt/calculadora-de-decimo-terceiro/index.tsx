"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { ptCalculadoraDeDecimoTerceiroFaqs } from "./faq";
import "./style.css";

const WARN = "Por favor, preencha este campo corretamente";

export default function CalculadoraDeDecimoTerceiro() {
  const [bruto, setBruto] = useState("");
  const [meses, setMeses] = useState("");
  const [dependentes, setDependentes] = useState("0");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const bNum = parseFloat(bruto);
  const mNum = parseInt(meses, 10);
  const dNum = parseInt(dependentes, 10) || 0;
  const validB = bruto.trim() !== "" && !isNaN(bNum) && bNum > 0;
  const validM = meses.trim() !== "" && !isNaN(mNum) && mNum >= 1 && mNum <= 12;

  const result = useMemo(() => {
    if (!validB || !validM) return null;
    const decimoBruto = (bNum / 12) * mNum;
    const parcela1 = decimoBruto / 2;
    const inss = Math.min(decimoBruto * 0.11, 951.62);
    const irrf = Math.max(0, (decimoBruto - inss - dNum * 189.59 - 2259.20) * 0.15);
    const parcela2 = Math.max(0, decimoBruto - parcela1 - inss - irrf);
    return { decimoBruto, parcela1, parcela2, inss, irrf, totalLiquido: parcela1 + parcela2 };
  }, [bNum, mNum, dNum, validB, validM]);

  const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <div className="calculadora-de-decimo-terceiro-1">
      <h1 className="calculadora-de-decimo-terceiro-2">Calculadora de Décimo Terceiro – Cálculo do 13º Salário 2026</h1>
      <div className="calculadora-de-decimo-terceiro-3">
        <div className="calculadora-de-decimo-terceiro-4">
          <div className="calculadora-de-decimo-terceiro-5">
            <label className="calculadora-de-decimo-terceiro-6" htmlFor="calculadora-de-decimo-terceiro-b">Salário Bruto (R$)</label>
            <input id="calculadora-de-decimo-terceiro-b" type="number" className="calculadora-de-decimo-terceiro-7" value={bruto} onChange={(e) => setBruto(e.target.value)} aria-invalid={!validB} />
            <p className="calculadora-de-decimo-terceiro-8" role="alert">{!validB ? WARN : ""}</p>
          </div>
          <div className="calculadora-de-decimo-terceiro-5">
            <label className="calculadora-de-decimo-terceiro-6" htmlFor="calculadora-de-decimo-terceiro-m">Meses Trabalhados (1 a 12)</label>
            <input id="calculadora-de-decimo-terceiro-m" type="number" min="1" max="12" className="calculadora-de-decimo-terceiro-7" value={meses} onChange={(e) => setMeses(e.target.value)} aria-invalid={!validM} />
            <p className="calculadora-de-decimo-terceiro-8" role="alert">{!validM ? WARN : ""}</p>
          </div>
          <div className="calculadora-de-decimo-terceiro-5">
            <label className="calculadora-de-decimo-terceiro-6" htmlFor="calculadora-de-decimo-terceiro-d">Dependentes</label>
            <input id="calculadora-de-decimo-terceiro-d" type="number" min="0" className="calculadora-de-decimo-terceiro-7" value={dependentes} onChange={(e) => setDependentes(e.target.value)} />
          </div>
        </div>
        {result && (
          <div className="calculadora-de-decimo-terceiro-9" aria-live="polite">
            <div className="calculadora-de-decimo-terceiro-10">
              <div className="calculadora-de-decimo-terceiro-11"><span className="calculadora-de-decimo-terceiro-12">13º Bruto</span><span className="calculadora-de-decimo-terceiro-13">{fmt(result.decimoBruto)}</span></div>
              <div className="calculadora-de-decimo-terceiro-11"><span className="calculadora-de-decimo-terceiro-12">1ª Parcela</span><span className="calculadora-de-decimo-terceiro-13">{fmt(result.parcela1)}</span></div>
              <div className="calculadora-de-decimo-terceiro-11"><span className="calculadora-de-decimo-terceiro-12">2ª Parcela Líquida</span><span className="calculadora-de-decimo-terceiro-13">{fmt(result.parcela2)}</span></div>
              <div className="calculadora-de-decimo-terceiro-11"><span className="calculadora-de-decimo-terceiro-12">Total Líquido</span><span className="calculadora-de-decimo-terceiro-13">{fmt(result.totalLiquido)}</span></div>
            </div>
            <div className="calculadora-de-decimo-terceiro-15">
              <button type="button" className="calculadora-de-decimo-terceiro-16" onClick={() => { setBruto(""); setMeses(""); }}>Limpar</button>
              <button type="button" className="calculadora-de-decimo-terceiro-16" onClick={() => window.print()}>Imprimir</button>
            </div>
          </div>
        )}
      </div>
      
      <div className="calculadora-de-decimo-terceiro-17">
        <p>
          A <strong>Calculadora de Décimo Terceiro</strong> foi desenvolvida para ajudar você a realizar calculadora de décimo terceiro, calcular decimo terceiro, calculadora 13 salario, cálculo do décimo terceiro, decimo terceiro como calcular, calculadora décimo terceiro proporcional com rapidez, precisão e totalmente grátis diretamente no navegador. Os resultados são atualizados automaticamente assim que você preenche os campos obrigatórios.
        </p>
        <p>
          Use esta ferramenta profissional para organizar seu orçamento, conferir seu holerite, planejar negociações salariais ou comparar diferentes cenários financeiros em reais (R$).
        </p>

        <h2>Como funciona a Calculadora de Décimo Terceiro?</h2>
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
          Seja em uma troca de emprego, aumento salarial, pedido de demissão ou simulação de crédito, a Calculadora de Décimo Terceiro oferece números claros para apoiar sua decisão.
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

      <section className="calculadora-de-decimo-terceiro-18" aria-label="Perguntas frequentes">
        <h2>Perguntas Frequentes (FAQ)</h2>
        {ptCalculadoraDeDecimoTerceiroFaqs.map((item, idx) => (
          <div key={idx} className="calculadora-de-decimo-terceiro-19">
            <h3>
              <button
                type="button"
                className="calculadora-de-decimo-terceiro-20"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="calculadora-de-decimo-terceiro-21">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>

    </div>
  );
}
