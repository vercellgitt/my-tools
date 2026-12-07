"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { ptIndiceMassaCorporalCalcularFaqs } from "./faq";

export default function IndiceMassaCorporalCalcularTool() {
  const [peso, setPeso] = useState<string>("");
  const [altura, setAltura] = useState<string>("");
  const [idade, setIdade] = useState<string>("");
  const [sexo, setSexo] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copiado, setCopiado] = useState<boolean>(false);

  const pesoNum = parseFloat(peso);
  const alturaNum = parseFloat(altura);
  const idadeNum = parseInt(idade, 10);

  const pesoValido = !isNaN(pesoNum) && pesoNum > 10 && pesoNum < 500;
  const alturaValida = !isNaN(alturaNum) && alturaNum > 50 && alturaNum < 270;
  const idadeValida = !isNaN(idadeNum) && idadeNum >= 18 && idadeNum <= 120;
  const sexoValido = sexo === "masculino" || sexo === "feminino";

  const tudoValido = pesoValido && alturaValida && idadeValida && sexoValido;

  let bmiScore = 0;
  let weightCategory = "";
  let bmiClassification = "";
  let minHealthy = 0;
  let maxHealthy = 0;
  let idealWeight = 0;
  let weightDiff = 0;
  let variacaoNecessaria = "";

  if (tudoValido) {
    const alturaM = alturaNum / 100;
    bmiScore = pesoNum / (alturaM * alturaM);
    minHealthy = 18.5 * alturaM * alturaM;
    maxHealthy = 24.9 * alturaM * alturaM;
    idealWeight = (sexo === "masculino" ? 22.0 : 21.5) * alturaM * alturaM;
    weightDiff = pesoNum - idealWeight;

    if (bmiScore < 18.5) {
      weightCategory = "Abaixo do peso";
      bmiClassification = "Magreza (IMC < 18,5 kg/m²)";
      const ganhar = minHealthy - pesoNum;
      variacaoNecessaria = `Ganhar pelo menos ${ganhar.toFixed(1)} kg para atingir a faixa saudável`;
    } else if (bmiScore < 25) {
      weightCategory = "Peso normal";
      bmiClassification = "Eutrofia / Peso Saudável (18,5 a 24,9 kg/m²)";
      variacaoNecessaria = "Manter o peso atual (0,0 kg de alteração necessária)";
    } else if (bmiScore < 30) {
      weightCategory = "Sobrepeso";
      bmiClassification = "Pré-obesidade / Sobrepeso (25,0 a 29,9 kg/m²)";
      const perder = pesoNum - maxHealthy;
      variacaoNecessaria = `Reduzir aproximadamente ${perder.toFixed(1)} kg para entrar na faixa saudável`;
    } else if (bmiScore < 35) {
      weightCategory = "Obesidade Grau I";
      bmiClassification = "Obesidade Classe I (30,0 a 34,9 kg/m²)";
      const perder = pesoNum - maxHealthy;
      variacaoNecessaria = `Reduzir aproximadamente ${perder.toFixed(1)} kg para entrar na faixa saudável`;
    } else if (bmiScore < 40) {
      weightCategory = "Obesidade Grau II";
      bmiClassification = "Obesidade Classe II (35,0 a 39,9 kg/m²)";
      const perder = pesoNum - maxHealthy;
      variacaoNecessaria = `Reduzir aproximadamente ${perder.toFixed(1)} kg com acompanhamento médico`;
    } else {
      weightCategory = "Obesidade Grau III";
      bmiClassification = "Obesidade Mórbida / Classe III (≥ 40,0 kg/m²)";
      const perder = pesoNum - maxHealthy;
      variacaoNecessaria = `Reduzir aproximadamente ${perder.toFixed(1)} kg com acompanhamento especializado`;
    }
  }

  const handleReset = () => {
    setPeso("");
    setAltura("");
    setIdade("");
    setSexo("");
    setCopiado(false);
  };

  const handleCopy = () => {
    if (!tudoValido) return;
    const texto = `Resultado IMC: ${bmiScore.toFixed(1)} kg/m² | Categoria: ${weightCategory} | Faixa Saudável: ${minHealthy.toFixed(1)} - ${maxHealthy.toFixed(1)} kg | Peso Ideal Estimado: ${idealWeight.toFixed(1)} kg`;
    navigator.clipboard?.writeText(texto);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  return (
    <section className="body-mass-1" aria-label="Calculadora de IMC Geral">
      <div className="body-mass-2">
        <h1 className="body-mass-3">Calculadora de IMC Online: Calcular Índice de Massa Corporal Grátis</h1>

        <div className="body-mass-4">
          <form onSubmit={(e) => e.preventDefault()} noValidate>
            <div className="body-mass-5">
              <div className="body-mass-6">
                <label htmlFor="body-mass-peso" className="body-mass-7">Peso (kg)</label>
                <input
                  id="body-mass-peso"
                  type="number"
                  inputMode="decimal"
                  step="0.1"
                  placeholder="Ex: 70"
                  value={peso}
                  onChange={(e) => setPeso(e.target.value)}
                  className="body-mass-8"
                  aria-describedby="body-mass-peso-err"
                />
                <p id="body-mass-peso-err" className="body-mass-9" aria-live="polite">
                  {!pesoValido ? "Por favor, complete o seu peso em kg (11 a 499)." : ""}
                </p>
              </div>

              <div className="body-mass-6">
                <label htmlFor="body-mass-altura" className="body-mass-7">Altura (cm)</label>
                <input
                  id="body-mass-altura"
                  type="number"
                  inputMode="decimal"
                  step="0.5"
                  placeholder="Ex: 175"
                  value={altura}
                  onChange={(e) => setAltura(e.target.value)}
                  className="body-mass-8"
                  aria-describedby="body-mass-altura-err"
                />
                <p id="body-mass-altura-err" className="body-mass-9" aria-live="polite">
                  {!alturaValida ? "Por favor, complete a sua altura em cm (51 a 269)." : ""}
                </p>
              </div>

              <div className="body-mass-6">
                <label htmlFor="body-mass-idade" className="body-mass-7">Idade (anos)</label>
                <input
                  id="body-mass-idade"
                  type="number"
                  inputMode="numeric"
                  placeholder="Ex: 30"
                  value={idade}
                  onChange={(e) => setIdade(e.target.value)}
                  className="body-mass-8"
                  aria-describedby="body-mass-idade-err"
                />
                <p id="body-mass-idade-err" className="body-mass-9" aria-live="polite">
                  {!idadeValida ? "Por favor, complete a sua idade adulta (18 a 120 anos)." : ""}
                </p>
              </div>

              <div className="body-mass-6">
                <label htmlFor="body-mass-sexo" className="body-mass-7">Sexo</label>
                <select
                  id="body-mass-sexo"
                  value={sexo}
                  onChange={(e) => setSexo(e.target.value)}
                  className="body-mass-8"
                  aria-describedby="body-mass-sexo-err"
                >
                  <option value="">Selecione o sexo</option>
                  <option value="masculino">Masculino</option>
                  <option value="feminino">Feminino</option>
                </select>
                <p id="body-mass-sexo-err" className="body-mass-9" aria-live="polite">
                  {!sexoValido ? "Por favor, complete a seleção do seu sexo." : ""}
                </p>
              </div>
            </div>

            {(peso || altura || idade || sexo) && (
              <div className="body-mass-10">
                <button type="button" onClick={handleReset} className="body-mass-11">
                  Limpar Campos
                </button>
              </div>
            )}
          </form>

          {tudoValido && (
            <div className="body-mass-12" role="region" aria-label="Resultados do Cálculo de IMC">
              <div className="body-mass-13">
                <div>
                  <span className="body-mass-18">BMI Score (Pontuação IMC)</span>
                  <div className="body-mass-14">{bmiScore.toFixed(1)} kg/m²</div>
                </div>
                <span className="body-mass-15">{weightCategory}</span>
              </div>

              <div className="body-mass-16">
                <div className="body-mass-17">
                  <span className="body-mass-18">Weight Category (Categoria)</span>
                  <span className="body-mass-19">{weightCategory}</span>
                </div>
                <div className="body-mass-17">
                  <span className="body-mass-18">Healthy Weight Range (Faixa Saudável)</span>
                  <span className="body-mass-19">{minHealthy.toFixed(1)} kg – {maxHealthy.toFixed(1)} kg</span>
                </div>
                <div className="body-mass-17">
                  <span className="body-mass-18">BMI Classification (Classificação OMS)</span>
                  <span className="body-mass-19">{bmiClassification}</span>
                </div>
                <div className="body-mass-17">
                  <span className="body-mass-18">Peso Ideal Estimado</span>
                  <span className="body-mass-19">{idealWeight.toFixed(1)} kg</span>
                </div>
                <div className="body-mass-17">
                  <span className="body-mass-18">Diferença de Peso</span>
                  <span className="body-mass-19">{weightDiff > 0 ? `+${weightDiff.toFixed(1)}` : weightDiff.toFixed(1)} kg</span>
                </div>
                <div className="body-mass-17">
                  <span className="body-mass-18">Variação Necessária de Peso</span>
                  <span className="body-mass-19">{variacaoNecessaria}</span>
                </div>
                <div className="body-mass-17">
                  <span className="body-mass-18">Fórmula Utilizada</span>
                  <span className="body-mass-19">IMC = Peso (kg) ÷ [Altura (m)]²</span>
                </div>
              </div>

              <div className="body-mass-34">
                <button type="button" onClick={handleCopy} className="body-mass-35">
                  Copiar Resultado
                </button>
                {copiado && <span className="body-mass-36" role="status">Copiado!</span>}
              </div>

              <p className="body-mass-20">
                <strong>Aviso Especial:</strong> A classificação geral do IMC destina-se apenas a adultos. Os resultados padrão não se aplicam a crianças ou mulheres grávidas.
              </p>
            </div>
          )}
        </div>

        <article className="body-mass-23">
          <p className="body-mass-24">
            A nossa ferramenta gratuita foi desenvolvida para quem procura <strong>calcular imc, imc calculo, calculo imc, imc calcular, imc cálculo</strong> de maneira instantânea, precisa e acessível em qualquer dispositivo. Com preenchimento automático imediato e interface limpa em português, você acompanha sua evolução corporal sem cadastros e com total privacidade no navegador.
          </p>
          <p className="body-mass-24">
            Ao utilizar este recurso educativo, os cálculos são processados em tempo real assim que todos os campos obrigatórios são preenchidos, apresentando indicadores completos de saúde, classificação detalhada e estimativas práticas para apoiar o diálogo com profissionais de nutrição e medicina preventiva.
          </p>

          <figure className="body-mass-25">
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
                Referência Educativa: Calculadora de IMC Online: Calcular Índice de Massa Corporal Grátis
              </text>
              <text x="340" y="122" textAnchor="middle" fontSize="11" fill="#4b5563">
                Fórmula padrão: Peso (kg) ÷ Altura² (m²) • Avalie sempre com orientação clínica individualizada
              </text>
            </svg>
            <figcaption className="body-mass-26">
              Guia visual das faixas de referência utilizadas na avaliação antropométrica e acompanhamento nutricional.
            </figcaption>
          </figure>

          <h2 className="body-mass-27">Como Usar a Ferramenta: Calcular imc Passo a Passo</h2>
          <p className="body-mass-24">
            Para obter resultados confiáveis relacionados a <strong>calcular 1mc, indice massa corporal calcular, calculadora de imc, como calcular o imc, como calcular imc, calculo de imc</strong>, basta informar os dados solicitados nos campos acima usando medidas recentes em quilogramas e centímetros. Nenhum valor padrão é inserido previamente para evitar leituras equivocadas, garantindo que cada cálculo reflita exclusivamente a sua realidade atual.
          </p>
          <p className="body-mass-24">
            Assim que o último campo obrigatório for completado, o painel de resultados exibe automaticamente o índice calculado, a faixa saudável estimada e a variação necessária para atingir o equilíbrio recomendado sem necessidade de clicar em botões adicionais.
          </p>

          <h2 className="body-mass-27">Principais Recursos e Precisão em Imc calculo</h2>
          <p className="body-mass-24">
            Nossa plataforma cobre de forma abrangente tópicos essenciais como <strong>calcular imc online, calcular o imc, medir imc, imc online, medidor de imc, calcular meu imc</strong>, oferecendo feedback visual imediato, alertas de preenchimento claro em cada campo e métricas detalhadas que ajudam a compreender a relação entre estatura e massa corporal.
          </p>
          <p className="body-mass-24">
            Além do cálculo instantâneo, você pode copiar o resumo completo dos seus resultados com um toque ou reiniciar todos os campos rapidamente para realizar novas simulações para familiares ou acompanhamento periódico.
          </p>

          <h2 className="body-mass-27">Exemplos Práticos e Interpretação de Calculo imc</h2>
          <p className="body-mass-24">
            Na prática clínica e educativa, compreender <strong>como calcular meu imc, meu imc, imc corporal, imc peso, fórmula imc, formula do imc</strong> permite identificar tanto situações de déficit nutricional quanto cenários de excesso de peso que merecem atenção preventiva. Por exemplo, alterações moderadas na alimentação e na rotina de exercícios aeróbicos e de força costumam produzir melhorias consistentes ao longo das semanas.
          </p>
          <p className="body-mass-24">
            Contudo, lembre-se de que fórmulas baseadas apenas em peso e altura não distinguem massa muscular magra de tecido adiposo, nem substituem exames laboratoriais, bioimpedância ou avaliação médica individualizada.
          </p>

          <h2 className="body-mass-27">Boas Práticas de Saúde e Acompanhamento: Teste imc</h2>
          <p className="body-mass-24">
            Ao consultar regularmente indicadores como <strong>formula calculo imc, calculadora de imc online, calculadora de imc adulto, calculadora de imc corporal, calcular imc gratis, teste imc</strong>, mantenha o foco em hábitos sustentáveis: priorize alimentos in natura, hidratação adequada ao longo do dia, sono reparador e acompanhamento profissional periódico.
          </p>
          <p className="body-mass-24">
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
              <a href="/pt/calculadora-do-imc-feminino">Calculadora de IMC Feminino</a>
              <a href="/pt/calculadora-de-imc-masculino">Calculadora de IMC Masculino</a>
              <a href="/pt/calculadora-de-imc-infantil">Calculadora de IMC Infantil</a>
              <a href="/pt/calculadora-de-imc-para-idosos">Calculadora de IMC para Idosos</a>
              <a href="/pt/calculadora-de-imc-na-gravidez">Calculadora de IMC na Gravidez</a>
              <a href="/pt/calculadora-de-peso-ideal">Calculadora de Peso Ideal</a>
              <a href="/pt/tabela-de-imc-e-classificacao">Tabela de IMC e Classificação</a>
              `),
            }}
          />
        </div>

        <section className="body-mass-28" aria-label="Perguntas Frequentes">
          <h2 className="body-mass-29">Perguntas Frequentes (FAQ)</h2>
          {ptIndiceMassaCorporalCalcularFaqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="body-mass-30">
                <h3 className="body-mass-31">
                  <button
                    type="button"
                    className="body-mass-32"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.question}</span>
                    <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && <div className="body-mass-33">{item.answer}</div>}
              </div>
            );
          })}
        </section>
      </div>
    </section>
  );
}
