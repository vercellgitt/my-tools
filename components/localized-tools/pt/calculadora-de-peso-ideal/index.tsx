"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { ptCalculadoraDePesoIdealFaqs } from "./faq";

export default function CalculadoraDePesoIdealTool() {
  const [altura, setAltura] = useState<string>("");
  const [pesoAtual, setPesoAtual] = useState<string>("");
  const [idade, setIdade] = useState<string>("");
  const [sexo, setSexo] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copiado, setCopiado] = useState<boolean>(false);

  const alturaNum = parseFloat(altura);
  const pesoNum = parseFloat(pesoAtual);
  const idadeNum = parseInt(idade, 10);

  const alturaValida = !isNaN(alturaNum) && alturaNum > 80 && alturaNum < 260;
  const pesoValido = !isNaN(pesoNum) && pesoNum > 15 && pesoNum < 450;
  const idadeValida = !isNaN(idadeNum) && idadeNum >= 18 && idadeNum <= 120;
  const sexoValido = sexo === "masculino" || sexo === "feminino";

  const tudoValido = alturaValida && pesoValido && idadeValida && sexoValido;

  let idealWeight = 0;
  let minHealthy = 0;
  let maxHealthy = 0;
  let weightDiff = 0;
  let bmiScore = 0;
  let bmiClassification = "";
  let pesoAPerder = 0;
  let pesoAGanhar = 0;

  if (tudoValido) {
    const alturaM = alturaNum / 100;
    const polegadasExtras = Math.max(0, (alturaNum - 152.4) / 2.54);
    const devine = sexo === "masculino"
      ? 50.0 + 2.3 * polegadasExtras
      : 45.5 + 2.3 * polegadasExtras;
    const imcIdealRef = (sexo === "masculino" ? 22.0 : 21.5) * alturaM * alturaM;
    idealWeight = (devine + imcIdealRef) / 2;

    minHealthy = 18.5 * alturaM * alturaM;
    maxHealthy = 24.9 * alturaM * alturaM;
    weightDiff = pesoNum - idealWeight;
    bmiScore = pesoNum / (alturaM * alturaM);
    pesoAPerder = pesoNum > maxHealthy ? pesoNum - maxHealthy : 0;
    pesoAGanhar = pesoNum < minHealthy ? minHealthy - pesoNum : 0;

    if (bmiScore < 18.5) {
      bmiClassification = "Abaixo do peso (< 18,5 kg/m²)";
    } else if (bmiScore < 25.0) {
      bmiClassification = "Peso normal / Saudável (18,5 a 24,9 kg/m²)";
    } else if (bmiScore < 30.0) {
      bmiClassification = "Sobrepeso (25,0 a 29,9 kg/m²)";
    } else if (bmiScore < 35.0) {
      bmiClassification = "Obesidade Grau I (30,0 a 34,9 kg/m²)";
    } else if (bmiScore < 40.0) {
      bmiClassification = "Obesidade Grau II (35,0 a 39,9 kg/m²)";
    } else {
      bmiClassification = "Obesidade Grau III (≥ 40,0 kg/m²)";
    }
  }

  const handleReset = () => {
    setAltura("");
    setPesoAtual("");
    setIdade("");
    setSexo("");
    setCopiado(false);
  };

  const handleCopy = () => {
    if (!tudoValido) return;
    const texto = `Peso Ideal Estimado: ${idealWeight.toFixed(1)} kg | Faixa Saudável: ${minHealthy.toFixed(1)} - ${maxHealthy.toFixed(1)} kg | IMC Atual: ${bmiScore.toFixed(1)} kg/m²`;
    navigator.clipboard?.writeText(texto);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  return (
    <section className="peso-ideal-1" aria-label="Calculadora de Peso Ideal por Altura e Idade: Descubra Seu Peso Saudável">
      <div className="peso-ideal-2">
        <h1 className="peso-ideal-3">Calculadora de Peso Ideal por Altura e Idade: Descubra Seu Peso Saudável</h1>

        <div className="peso-ideal-4">
          <form onSubmit={(e) => e.preventDefault()} noValidate>
            <div className="peso-ideal-5">
              <div className="peso-ideal-6">
                <label htmlFor="peso-ideal-altura" className="peso-ideal-7">Altura (cm)</label>
                <input
                  id="peso-ideal-altura"
                  type="number"
                  inputMode="decimal"
                  step="0.5"
                  placeholder="Ex: 172"
                  value={altura}
                  onChange={(e) => setAltura(e.target.value)}
                  className="peso-ideal-8"
                  aria-describedby="peso-ideal-altura-err"
                />
                <p id="peso-ideal-altura-err" className="peso-ideal-9" aria-live="polite">
                  {!alturaValida ? "Por favor, complete a sua altura em cm." : ""}
                </p>
              </div>

              <div className="peso-ideal-6">
                <label htmlFor="peso-ideal-peso" className="peso-ideal-7">Peso atual (kg)</label>
                <input
                  id="peso-ideal-peso"
                  type="number"
                  inputMode="decimal"
                  step="0.1"
                  placeholder="Ex: 74"
                  value={pesoAtual}
                  onChange={(e) => setPesoAtual(e.target.value)}
                  className="peso-ideal-8"
                  aria-describedby="peso-ideal-peso-err"
                />
                <p id="peso-ideal-peso-err" className="peso-ideal-9" aria-live="polite">
                  {!pesoValido ? "Por favor, complete o seu peso atual em kg." : ""}
                </p>
              </div>

              <div className="peso-ideal-6">
                <label htmlFor="peso-ideal-idade" className="peso-ideal-7">Idade (anos)</label>
                <input
                  id="peso-ideal-idade"
                  type="number"
                  inputMode="numeric"
                  placeholder="Ex: 32"
                  value={idade}
                  onChange={(e) => setIdade(e.target.value)}
                  className="peso-ideal-8"
                  aria-describedby="peso-ideal-idade-err"
                />
                <p id="peso-ideal-idade-err" className="peso-ideal-9" aria-live="polite">
                  {!idadeValida ? "Por favor, complete a sua idade (18 a 120 anos)." : ""}
                </p>
              </div>

              <div className="peso-ideal-6">
                <label htmlFor="peso-ideal-sexo" className="peso-ideal-7">Sexo</label>
                <select
                  id="peso-ideal-sexo"
                  value={sexo}
                  onChange={(e) => setSexo(e.target.value)}
                  className="peso-ideal-8"
                  aria-describedby="peso-ideal-sexo-err"
                >
                  <option value="">Selecione o sexo</option>
                  <option value="masculino">Masculino</option>
                  <option value="feminino">Feminino</option>
                </select>
                <p id="peso-ideal-sexo-err" className="peso-ideal-9" aria-live="polite">
                  {!sexoValido ? "Por favor, complete selecionando o sexo." : ""}
                </p>
              </div>
            </div>

            {(altura || pesoAtual || idade || sexo) && (
              <div className="peso-ideal-10">
                <button type="button" onClick={handleReset} className="peso-ideal-11">
                  Limpar Campos
                </button>
              </div>
            )}
          </form>

          {tudoValido && (
            <div className="peso-ideal-12" role="region" aria-label="Resultados de Peso Ideal">
              <div className="peso-ideal-13">
                <div>
                  <span className="peso-ideal-18">Peso Ideal Estimado</span>
                  <div className="peso-ideal-14">{idealWeight.toFixed(1)} kg</div>
                </div>
                <span className="peso-ideal-15">IMC: {bmiScore.toFixed(1)} kg/m²</span>
              </div>

              <div className="peso-ideal-16">
                <div className="peso-ideal-17">
                  <span className="peso-ideal-18">Peso Ideal Estimado</span>
                  <span className="peso-ideal-19">{idealWeight.toFixed(1)} kg</span>
                </div>
                <div className="peso-ideal-17">
                  <span className="peso-ideal-18">Healthy Weight Range</span>
                  <span className="peso-ideal-19">{minHealthy.toFixed(1)} kg – {maxHealthy.toFixed(1)} kg</span>
                </div>
                <div className="peso-ideal-17">
                  <span className="peso-ideal-18">Peso Atual</span>
                  <span className="peso-ideal-19">{pesoNum.toFixed(1)} kg</span>
                </div>
                <div className="peso-ideal-17">
                  <span className="peso-ideal-18">Diferença de Peso</span>
                  <span className="peso-ideal-19">{weightDiff > 0 ? `+${weightDiff.toFixed(1)}` : weightDiff.toFixed(1)} kg</span>
                </div>
                <div className="peso-ideal-17">
                  <span className="peso-ideal-18">BMI Score</span>
                  <span className="peso-ideal-19">{bmiScore.toFixed(1)} kg/m²</span>
                </div>
                <div className="peso-ideal-17">
                  <span className="peso-ideal-18">BMI Classification</span>
                  <span className="peso-ideal-19">{bmiClassification}</span>
                </div>
                <div className="peso-ideal-17">
                  <span className="peso-ideal-18">Peso a Perder</span>
                  <span className="peso-ideal-19">{pesoAPerder.toFixed(1)} kg</span>
                </div>
                <div className="peso-ideal-17">
                  <span className="peso-ideal-18">Peso a Ganhar</span>
                  <span className="peso-ideal-19">{pesoAGanhar.toFixed(1)} kg</span>
                </div>
              </div>

              <div className="peso-ideal-34">
                <button type="button" onClick={handleCopy} className="peso-ideal-35">
                  Copiar Resultado
                </button>
                {copiado && <span className="peso-ideal-36" role="status">Copiado!</span>}
              </div>

              <p className="peso-ideal-20">
                <strong>Aviso Especial:</strong> A classificação geral do IMC e o cálculo de peso ideal por altura destinam-se apenas a adultos. Os resultados padrão não se aplicam a crianças ou mulheres grávidas.
              </p>
            </div>
          )}
        </div>

        <article className="peso-ideal-23">
          <p className="peso-ideal-24">
            A nossa ferramenta gratuita foi desenvolvida para quem procura <strong>calcular peso ideal, calculadora do peso ideal, calculadora de peso ideal, peso ideal por altura, peso ideal para altura</strong> de maneira instantânea, precisa e acessível em qualquer dispositivo. Com preenchimento automático imediato e interface limpa em português, você acompanha sua evolução corporal sem cadastros e com total privacidade no navegador.
          </p>
          <p className="peso-ideal-24">
            Ao utilizar este recurso educativo, os cálculos são processados em tempo real assim que todos os campos obrigatórios são preenchidos, apresentando indicadores completos de saúde, classificação detalhada e estimativas práticas para apoiar o diálogo com profissionais de nutrição e medicina preventiva.
          </p>

          <figure className="peso-ideal-25">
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
                Referência Educativa: Calculadora de Peso Ideal por Altura e Idade: Descubra Seu Peso Saudável
              </text>
              <text x="340" y="122" textAnchor="middle" fontSize="11" fill="#4b5563">
                Fórmula padrão: Peso (kg) ÷ Altura² (m²) • Avalie sempre com orientação clínica individualizada
              </text>
            </svg>
            <figcaption className="peso-ideal-26">
              Guia visual das faixas de referência utilizadas na avaliação antropométrica e acompanhamento nutricional.
            </figcaption>
          </figure>

          <h2 className="peso-ideal-27">Como Usar a Ferramenta: Calcular peso ideal Passo a Passo</h2>
          <p className="peso-ideal-24">
            Para obter resultados confiáveis relacionados a <strong>como saber meu peso ideal, como saber o peso ideal, meu peso ideal</strong>, basta informar os dados solicitados nos campos acima usando medidas recentes em quilogramas e centímetros. Nenhum valor padrão é inserido previamente para evitar leituras equivocadas, garantindo que cada cálculo reflita exclusivamente a sua realidade atual.
          </p>
          <p className="peso-ideal-24">
            Assim que o último campo obrigatório for completado, o painel de resultados exibe automaticamente o índice calculado, a faixa saudável estimada e a variação necessária para atingir o equilíbrio recomendado sem necessidade de clicar em botões adicionais.
          </p>

          <h2 className="peso-ideal-27">Principais Recursos e Precisão em Calculadora do peso ideal</h2>
          <p className="peso-ideal-24">
            Nossa plataforma cobre de forma abrangente tópicos essenciais como <strong>altura e peso ideal, calcular imc peso ideal, peso ideal pela altura</strong>, oferecendo feedback visual imediato, alertas de preenchimento claro em cada campo e métricas detalhadas que ajudam a compreender a relação entre estatura e massa corporal.
          </p>
          <p className="peso-ideal-24">
            Além do cálculo instantâneo, você pode copiar o resumo completo dos seus resultados com um toque ou reiniciar todos os campos rapidamente para realizar novas simulações para familiares ou acompanhamento periódico.
          </p>

          <h2 className="peso-ideal-27">Exemplos Práticos e Interpretação de Calculadora de peso ideal</h2>
          <p className="peso-ideal-24">
            Na prática clínica e educativa, compreender <strong>como saber o meu peso ideal, peso ideal idade altura, tabela de peso ideal pela altura</strong> permite identificar tanto situações de déficit nutricional quanto cenários de excesso de peso que merecem atenção preventiva. Por exemplo, alterações moderadas na alimentação e na rotina de exercícios aeróbicos e de força costumam produzir melhorias consistentes ao longo das semanas.
          </p>
          <p className="peso-ideal-24">
            Contudo, lembre-se de que fórmulas baseadas apenas em peso e altura não distinguem massa muscular magra de tecido adiposo, nem substituem exames laboratoriais, bioimpedância ou avaliação médica individualizada.
          </p>

          <h2 className="peso-ideal-27">Boas Práticas de Saúde e Acompanhamento: Meu peso ideal como saber</h2>
          <p className="peso-ideal-24">
            Ao consultar regularmente indicadores como <strong>meu peso esta ideal, meu peso ideal como saber</strong>, mantenha o foco em hábitos sustentáveis: priorize alimentos in natura, hidratação adequada ao longo do dia, sono reparador e acompanhamento profissional periódico.
          </p>
          <p className="peso-ideal-24">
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
              <a href="/pt/calculadora-de-imc-na-gravidez">Calculadora de IMC na Gravidez</a>
              <a href="/pt/tabela-de-imc-e-classificacao">Tabela de IMC e Classificação</a>
              `),
            }}
          />
        </div>

        <section className="peso-ideal-28" aria-label="Perguntas Frequentes">
          <h2 className="peso-ideal-29">Perguntas Frequentes (FAQ)</h2>
          {ptCalculadoraDePesoIdealFaqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="peso-ideal-30">
                <h3 className="peso-ideal-31">
                  <button
                    type="button"
                    className="peso-ideal-32"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.question}</span>
                    <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && <div className="peso-ideal-33">{item.answer}</div>}
              </div>
            );
          })}
        </section>
      </div>
    </section>
  );
}
