"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { ptCalculadoraDeImcNaGravidezFaqs } from "./faq";

export default function CalculadoraDeImcNaGravidezTool() {
  const [pesoPre, setPesoPre] = useState<string>("");
  const [pesoAtual, setPesoAtual] = useState<string>("");
  const [altura, setAltura] = useState<string>("");
  const [semanas, setSemanas] = useState<string>("");
  const [numBebes, setNumBebes] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copiado, setCopiado] = useState<boolean>(false);

  const pesoPreNum = parseFloat(pesoPre);
  const pesoAtualNum = parseFloat(pesoAtual);
  const alturaNum = parseFloat(altura);
  const semanasNum = parseInt(semanas, 10);

  const preValido = !isNaN(pesoPreNum) && pesoPreNum >= 30 && pesoPreNum <= 250;
  const atualValido = !isNaN(pesoAtualNum) && pesoAtualNum >= 30 && pesoAtualNum <= 280;
  const alturaValida = !isNaN(alturaNum) && alturaNum >= 120 && alturaNum <= 220;
  const semanasValida = !isNaN(semanasNum) && semanasNum >= 1 && semanasNum <= 42;
  const bebesValido = numBebes === "1" || numBebes === "2";

  const imcPreAuto = preValido && alturaValida
    ? (pesoPreNum / Math.pow(alturaNum / 100, 2)).toFixed(1)
    : "";

  const tudoValido = preValido && atualValido && alturaValida && semanasValida && bebesValido;

  let bmiPre = 0;
  let ganhoTotal = 0;
  let faixaRecomendadaTotal = "";
  let faixaEsperadaAgora = "";
  let progressoStatus = "";
  let diferencaPeso = 0;
  let orientacao = "";

  if (tudoValido) {
    const alturaM = alturaNum / 100;
    bmiPre = pesoPreNum / (alturaM * alturaM);
    ganhoTotal = pesoAtualNum - pesoPreNum;

    let minTotal = 11.5;
    let maxTotal = 16.0;
    let minFirstTri = 0.5;
    let maxFirstTri = 2.0;
    let minWeekly = 0.35;
    let maxWeekly = 0.50;

    if (numBebes === "1") {
      if (bmiPre < 18.5) {
        minTotal = 12.5; maxTotal = 18.0; minWeekly = 0.44; maxWeekly = 0.58;
      } else if (bmiPre < 25.0) {
        minTotal = 11.5; maxTotal = 16.0; minWeekly = 0.35; maxWeekly = 0.50;
      } else if (bmiPre < 30.0) {
        minTotal = 7.0; maxTotal = 11.5; minWeekly = 0.23; maxWeekly = 0.33;
      } else {
        minTotal = 5.0; maxTotal = 9.0; minWeekly = 0.17; maxWeekly = 0.27;
      }
    } else {
      if (bmiPre < 25.0) {
        minTotal = 17.0; maxTotal = 25.0; minWeekly = 0.55; maxWeekly = 0.75;
      } else if (bmiPre < 30.0) {
        minTotal = 14.0; maxTotal = 23.0; minWeekly = 0.45; maxWeekly = 0.68;
      } else {
        minTotal = 11.0; maxTotal = 19.0; minWeekly = 0.35; maxWeekly = 0.55;
      }
    }

    let minAtWeek = 0;
    let maxAtWeek = 0;
    if (semanasNum <= 13) {
      const frac = semanasNum / 13;
      minAtWeek = minFirstTri * frac;
      maxAtWeek = maxFirstTri * frac;
    } else {
      const extraWeeks = semanasNum - 13;
      minAtWeek = minFirstTri + extraWeeks * minWeekly;
      maxAtWeek = maxFirstTri + extraWeeks * maxWeekly;
    }

    faixaRecomendadaTotal = `${minTotal.toFixed(1)} kg a ${maxTotal.toFixed(1)} kg (até 40 semanas)`;
    faixaEsperadaAgora = `${minAtWeek.toFixed(1)} kg a ${maxAtWeek.toFixed(1)} kg (na ${semanasNum}ª semana)`;

    const midExpected = (minAtWeek + maxAtWeek) / 2;
    diferencaPeso = ganhoTotal - midExpected;

    if (ganhoTotal < minAtWeek) {
      progressoStatus = "Abaixo da faixa esperada para a idade gestacional";
      orientacao = "O ganho de peso atual está abaixo da curva esperada para esta semana. Converse com seu obstetra para avaliar a nutrição e o crescimento fetal.";
    } else if (ganhoTotal <= maxAtWeek) {
      progressoStatus = "Dentro da faixa recomendada para a idade gestacional";
      orientacao = "Seu ganho de peso gestacional acompanha adequadamente as diretrizes de referência. Continue o acompanhamento pré-natal regular e hidratação.";
    } else {
      progressoStatus = "Acima da faixa esperada para a idade gestacional";
      orientacao = "O ganho acumulado está acima da referência para esta semana. Não faça dietas restritivas; compartilhe este dado com seu médico obstetra.";
    }
  }

  const handleReset = () => {
    setPesoPre("");
    setPesoAtual("");
    setAltura("");
    setSemanas("");
    setNumBebes("");
    setCopiado(false);
  };

  const handleCopy = () => {
    if (!tudoValido) return;
    const texto = `IMC Pré-Gestacional: ${bmiPre.toFixed(1)} kg/m² | Semana: ${semanasNum} | Ganho Atual: ${ganhoTotal.toFixed(1)} kg | Meta Total: ${faixaRecomendadaTotal}`;
    navigator.clipboard?.writeText(texto);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  return (
    <section className="imc-gravidez-1" aria-label="Calculadora de IMC na Gravidez: Acompanhamento de Peso para Gestante">
      <div className="imc-gravidez-2">
        <h1 className="imc-gravidez-3">Calculadora de IMC na Gravidez: Acompanhamento de Peso para Gestante</h1>

        <div className="imc-gravidez-4">
          <form onSubmit={(e) => e.preventDefault()} noValidate>
            <div className="imc-gravidez-5">
              <div className="imc-gravidez-6">
                <label htmlFor="imc-gravidez-pesopre" className="imc-gravidez-7">Peso antes da gravidez (kg)</label>
                <input
                  id="imc-gravidez-pesopre"
                  type="number"
                  inputMode="decimal"
                  step="0.1"
                  placeholder="Ex: 60"
                  value={pesoPre}
                  onChange={(e) => setPesoPre(e.target.value)}
                  className="imc-gravidez-8"
                  aria-describedby="imc-gravidez-pesopre-err"
                />
                <p id="imc-gravidez-pesopre-err" className="imc-gravidez-9" aria-live="polite">
                  {!preValido ? "Por favor, complete o peso antes da gravidez (kg)." : ""}
                </p>
              </div>

              <div className="imc-gravidez-6">
                <label htmlFor="imc-gravidez-pesoatual" className="imc-gravidez-7">Peso atual (kg)</label>
                <input
                  id="imc-gravidez-pesoatual"
                  type="number"
                  inputMode="decimal"
                  step="0.1"
                  placeholder="Ex: 66.5"
                  value={pesoAtual}
                  onChange={(e) => setPesoAtual(e.target.value)}
                  className="imc-gravidez-8"
                  aria-describedby="imc-gravidez-pesoatual-err"
                />
                <p id="imc-gravidez-pesoatual-err" className="imc-gravidez-9" aria-live="polite">
                  {!atualValido ? "Por favor, complete o seu peso atual (kg)." : ""}
                </p>
              </div>

              <div className="imc-gravidez-6">
                <label htmlFor="imc-gravidez-altura" className="imc-gravidez-7">Altura (cm)</label>
                <input
                  id="imc-gravidez-altura"
                  type="number"
                  inputMode="decimal"
                  step="0.5"
                  placeholder="Ex: 164"
                  value={altura}
                  onChange={(e) => setAltura(e.target.value)}
                  className="imc-gravidez-8"
                  aria-describedby="imc-gravidez-altura-err"
                />
                <p id="imc-gravidez-altura-err" className="imc-gravidez-9" aria-live="polite">
                  {!alturaValida ? "Por favor, complete a sua altura em cm." : ""}
                </p>
              </div>

              <div className="imc-gravidez-6">
                <label htmlFor="imc-gravidez-semanas" className="imc-gravidez-7">Idade gestacional (semanas)</label>
                <input
                  id="imc-gravidez-semanas"
                  type="number"
                  inputMode="numeric"
                  placeholder="Ex: 24"
                  value={semanas}
                  onChange={(e) => setSemanas(e.target.value)}
                  className="imc-gravidez-8"
                  aria-describedby="imc-gravidez-semanas-err"
                />
                <p id="imc-gravidez-semanas-err" className="imc-gravidez-9" aria-live="polite">
                  {!semanasValida ? "Por favor, complete a idade gestacional (1 a 42 semanas)." : ""}
                </p>
              </div>

              <div className="imc-gravidez-6">
                <label htmlFor="imc-gravidez-bebes" className="imc-gravidez-7">Número de bebês</label>
                <select
                  id="imc-gravidez-bebes"
                  value={numBebes}
                  onChange={(e) => setNumBebes(e.target.value)}
                  className="imc-gravidez-8"
                  aria-describedby="imc-gravidez-bebes-err"
                >
                  <option value="">Selecione a gestação</option>
                  <option value="1">1 bebê (Gestação única)</option>
                  <option value="2">2 bebês (Gestação gemelar)</option>
                </select>
                <p id="imc-gravidez-bebes-err" className="imc-gravidez-9" aria-live="polite">
                  {!bebesValido ? "Por favor, complete selecionando o número de bebês." : ""}
                </p>
              </div>

              <div className="imc-gravidez-6">
                <label htmlFor="imc-gravidez-imcpre" className="imc-gravidez-7">IMC antes da gravidez (Automático)</label>
                <input
                  id="imc-gravidez-imcpre"
                  type="text"
                  readOnly
                  value={imcPreAuto ? `${imcPreAuto} kg/m²` : ""}
                  placeholder="Calculado automaticamente"
                  className="imc-gravidez-8"
                  aria-describedby="imc-gravidez-imcpre-info"
                />
                <p id="imc-gravidez-imcpre-info" className="imc-gravidez-9" aria-live="polite">
                  {!imcPreAuto ? "Preencha peso pré-gestacional e altura acima." : ""}
                </p>
              </div>
            </div>

            {(pesoPre || pesoAtual || altura || semanas || numBebes) && (
              <div className="imc-gravidez-10">
                <button type="button" onClick={handleReset} className="imc-gravidez-11">
                  Limpar Campos
                </button>
              </div>
            )}
          </form>

          {tudoValido && (
            <div className="imc-gravidez-12" role="region" aria-label="Resultados do IMC na Gravidez">
              <div className="imc-gravidez-13">
                <div>
                  <span className="imc-gravidez-18">BMI Antes da Gravidez & Ganho Atual</span>
                  <div className="imc-gravidez-14">{bmiPre.toFixed(1)} kg/m² • {ganhoTotal >= 0 ? `+${ganhoTotal.toFixed(1)}` : ganhoTotal.toFixed(1)} kg</div>
                </div>
                <span className="imc-gravidez-15">{semanasNum}ª Semana</span>
              </div>

              <div className="imc-gravidez-16">
                <div className="imc-gravidez-17">
                  <span className="imc-gravidez-18">BMI Antes da Gravidez</span>
                  <span className="imc-gravidez-19">{bmiPre.toFixed(1)} kg/m²</span>
                </div>
                <div className="imc-gravidez-17">
                  <span className="imc-gravidez-18">Peso Atual</span>
                  <span className="imc-gravidez-19">{pesoAtualNum.toFixed(1)} kg</span>
                </div>
                <div className="imc-gravidez-17">
                  <span className="imc-gravidez-18">Ganho de Peso Total</span>
                  <span className="imc-gravidez-19">{ganhoTotal >= 0 ? `+${ganhoTotal.toFixed(1)}` : ganhoTotal.toFixed(1)} kg</span>
                </div>
                <div className="imc-gravidez-17">
                  <span className="imc-gravidez-18">Idade Gestacional</span>
                  <span className="imc-gravidez-19">{semanasNum} semanas ({numBebes === "1" ? "Única" : "Gemelar"})</span>
                </div>
                <div className="imc-gravidez-17">
                  <span className="imc-gravidez-18">Faixa de Ganho de Peso Recomendada</span>
                  <span className="imc-gravidez-19">{faixaRecomendadaTotal} | {faixaEsperadaAgora}</span>
                </div>
                <div className="imc-gravidez-17">
                  <span className="imc-gravidez-18">Progresso do Ganho de Peso</span>
                  <span className="imc-gravidez-19">{progressoStatus}</span>
                </div>
                <div className="imc-gravidez-17">
                  <span className="imc-gravidez-18">Diferença de Peso (vs. Média Esperada)</span>
                  <span className="imc-gravidez-19">{diferencaPeso >= 0 ? `+${diferencaPeso.toFixed(1)}` : diferencaPeso.toFixed(1)} kg</span>
                </div>
                <div className="imc-gravidez-17">
                  <span className="imc-gravidez-18">Orientação Educativa</span>
                  <span className="imc-gravidez-19">{orientacao}</span>
                </div>
              </div>

              <div className="imc-gravidez-34">
                <button type="button" onClick={handleCopy} className="imc-gravidez-35">
                  Copiar Resultado
                </button>
                {copiado && <span className="imc-gravidez-36" role="status">Copiado!</span>}
              </div>

              <p className="imc-gravidez-20">
                <strong>Aviso Especial:</strong> Durante a gravidez não se utiliza a classificação comum de IMC adulto. O acompanhamento baseia-se no IMC pré-gestacional e nas metas recomendadas de ganho ponderal gestacional (IOM).
              </p>
            </div>
          )}
        </div>

        <article className="imc-gravidez-23">
          <p className="imc-gravidez-24">
            A nossa ferramenta gratuita foi desenvolvida para quem procura <strong>imc gestante, calculadora de imc na gravidez, ganho de peso na gravidez, imc pré gestacional, peso ideal gestante</strong> de maneira instantânea, precisa e acessível em qualquer dispositivo. Com preenchimento automático imediato e interface limpa em português, você acompanha sua evolução corporal sem cadastros e com total privacidade no navegador.
          </p>
          <p className="imc-gravidez-24">
            Ao utilizar este recurso educativo, os cálculos são processados em tempo real assim que todos os campos obrigatórios são preenchidos, apresentando indicadores completos de saúde, classificação detalhada e estimativas práticas para apoiar o diálogo com profissionais de nutrição e medicina preventiva.
          </p>

          <figure className="imc-gravidez-25">
            <svg
              width="100%"
              height="150"
              viewBox="0 0 680 150"
              role="img"
              aria-label="Escala visual educativa de classificação do Índice de Massa Corporal"
            >
              <rect x="10" y="25" width="155" height="44" rx="6" fill="#e6f4ea" stroke="#006600" strokeWidth="1.5" />
              <text x="87" y="45" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">Abaixo do Peso</text>
              <text x="87" y="61" textAnchor="middle" fontSize="11" fill="#374151">&lt; 18,5 kg/m²</text>
              <rect x="175" y="25" width="160" height="44" rx="6" fill="#006600" />
              <text x="255" y="45" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">Peso Normal</text>
              <text x="255" y="61" textAnchor="middle" fontSize="11" fill="#f0fdf4">18,5 – 24,9 kg/m²</text>
              <rect x="345" y="25" width="155" height="44" rx="6" fill="#fef2f2" stroke="#c8102e" strokeWidth="1.5" />
              <text x="422" y="45" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">Sobrepeso</text>
              <text x="422" y="61" textAnchor="middle" fontSize="11" fill="#374151">25,0 – 29,9 kg/m²</text>
              <rect x="510" y="25" width="160" height="44" rx="6" fill="#c8102e" />
              <text x="590" y="45" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">Obesidade</text>
              <text x="590" y="61" textAnchor="middle" fontSize="11" fill="#fff1f2">&ge; 30,0 kg/m²</text>
              <text x="340" y="102" textAnchor="middle" fontSize="12" fontWeight="700" fill="#111827">
                Referência Educativa: Calculadora de IMC na Gravidez: Acompanhamento de Peso para Gestante
              </text>
              <text x="340" y="122" textAnchor="middle" fontSize="11" fill="#4b5563">
                Fórmula padrão: Peso (kg) ÷ Altura² (m²) • Avalie sempre com orientação clínica individualizada
              </text>
            </svg>
            <figcaption className="imc-gravidez-26">
              Guia visual das faixas de referência utilizadas na avaliação antropométrica e acompanhamento nutricional.
            </figcaption>
          </figure>

          <h2 className="imc-gravidez-27">Como Usar a Ferramenta: Imc gestante Passo a Passo</h2>
          <p className="imc-gravidez-24">
            Para obter resultados confiáveis relacionados a <strong>tabela ganho de peso gravidez, calcular imc gestante</strong>, basta informar os dados solicitados nos campos acima usando medidas recentes em quilogramas e centímetros. Nenhum valor padrão é inserido previamente para evitar leituras equivocadas, garantindo que cada cálculo reflita exclusivamente a sua realidade atual.
          </p>
          <p className="imc-gravidez-24">
            Assim que o último campo obrigatório for completado, o painel de resultados exibe automaticamente o índice calculado, a faixa saudável estimada e a variação necessária para atingir o equilíbrio recomendado sem necessidade de clicar em botões adicionais.
          </p>

          <h2 className="imc-gravidez-27">Principais Recursos e Precisão em Calculadora de imc na gravidez</h2>
          <p className="imc-gravidez-24">
            Nossa plataforma cobre de forma abrangente tópicos essenciais como <strong>imc gravidez semanas, acompanhamento peso gestação</strong>, oferecendo feedback visual imediato, alertas de preenchimento claro em cada campo e métricas detalhadas que ajudam a compreender a relação entre estatura e massa corporal.
          </p>
          <p className="imc-gravidez-24">
            Além do cálculo instantâneo, você pode copiar o resumo completo dos seus resultados com um toque ou reiniciar todos os campos rapidamente para realizar novas simulações para familiares ou acompanhamento periódico.
          </p>

          <h2 className="imc-gravidez-27">Exemplos Práticos e Interpretação de Ganho de peso na gravidez</h2>
          <p className="imc-gravidez-24">
            Na prática clínica e educativa, compreender <strong>imc gestação gemelar</strong> permite identificar tanto situações de déficit nutricional quanto cenários de excesso de peso que merecem atenção preventiva. Por exemplo, alterações moderadas na alimentação e na rotina de exercícios aeróbicos e de força costumam produzir melhorias consistentes ao longo das semanas.
          </p>
          <p className="imc-gravidez-24">
            Contudo, lembre-se de que fórmulas baseadas apenas em peso e altura não distinguem massa muscular magra de tecido adiposo, nem substituem exames laboratoriais, bioimpedância ou avaliação médica individualizada.
          </p>

          <h2 className="imc-gravidez-27">Boas Práticas de Saúde e Acompanhamento: Imc gestação gemelar</h2>
          <p className="imc-gravidez-24">
            Ao consultar regularmente indicadores como <strong>imc gestante, calculadora de imc na gravidez</strong>, mantenha o foco em hábitos sustentáveis: priorize alimentos in natura, hidratação adequada ao longo do dia, sono reparador e acompanhamento profissional periódico.
          </p>
          <p className="imc-gravidez-24">
            Atenção especial deve ser dada a grupos específicos como crianças, adolescentes em fase de crescimento, gestantes e pessoas idosas, que possuem curvas e faixas próprias de referência nutricional.
          </p>
        </article>

        {/* Internal and External Links */}
        <div className="maintenance-1">
          <p>
            Também pode achar úteis estas ferramentas e guias de saúde:
          </p>
          <p
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(`
              <a href="/pt/indice-massa-corporal-calcular">Calculadora de IMC Geral</a>
              <a href="/pt/calculadora-do-imc-feminino">Calculadora de IMC Feminino</a>
              <a href="/pt/calculadora-de-imc-masculino">Calculadora de IMC Masculino</a>
              <a href="/pt/calculadora-de-imc-infantil">Calculadora de IMC Infantil</a>
              <a href="/pt/calculadora-de-imc-para-idosos">Calculadora de IMC para Idosos</a>
              <a href="/pt/calculadora-de-peso-ideal">Calculadora de Peso Ideal</a>
              <a href="/pt/tabela-de-imc-e-classificacao">Tabela de IMC e Classificação</a>
              `),
            }}
          />
        </div>

        <section className="imc-gravidez-28" aria-label="Perguntas Frequentes">
          <h2 className="imc-gravidez-29">Perguntas Frequentes (FAQ)</h2>
          {ptCalculadoraDeImcNaGravidezFaqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="imc-gravidez-30">
                <h3 className="imc-gravidez-31">
                  <button
                    type="button"
                    className="imc-gravidez-32"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.question}</span>
                    <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && <div className="imc-gravidez-33">{item.answer}</div>}
              </div>
            );
          })}
        </section>
      </div>
    </section>
  );
}
