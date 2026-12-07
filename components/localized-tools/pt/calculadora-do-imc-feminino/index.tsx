"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { ptCalculadoraDoImcFemininoFaqs } from "./faq";

export default function CalculadoraDoImcFemininoTool() {
  const [peso, setPeso] = useState<string>("");
  const [altura, setAltura] = useState<string>("");
  const [idade, setIdade] = useState<string>("");
  const [sexo, setSexo] = useState<string>("");
  const [objetivo, setObjetivo] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copiado, setCopiado] = useState<boolean>(false);

  const pesoNum = parseFloat(peso);
  const alturaNum = parseFloat(altura);
  const idadeNum = parseInt(idade, 10);

  const pesoValido = !isNaN(pesoNum) && pesoNum > 15 && pesoNum < 450;
  const alturaValida = !isNaN(alturaNum) && alturaNum > 80 && alturaNum < 260;
  const idadeValida = !isNaN(idadeNum) && idadeNum >= 18 && idadeNum <= 120;
  const sexoValido = sexo === "feminino";
  const objetivoValido = objetivo !== "";

  const tudoValido = pesoValido && alturaValida && idadeValida && sexoValido && objetivoValido;

  let bmiScore = 0;
  let weightCategory = "";
  let bmiClassification = "";
  let minHealthy = 0;
  let maxHealthy = 0;
  let idealWeight = 0;
  let weightDiff = 0;
  let pesoAPerder = 0;
  let pesoAGanhar = 0;
  let recomendacao = "";

  if (tudoValido) {
    const alturaM = alturaNum / 100;
    bmiScore = pesoNum / (alturaM * alturaM);
    minHealthy = 18.5 * alturaM * alturaM;
    maxHealthy = 24.9 * alturaM * alturaM;
    idealWeight = 21.5 * alturaM * alturaM;
    weightDiff = pesoNum - idealWeight;
    pesoAPerder = pesoNum > maxHealthy ? pesoNum - maxHealthy : 0;
    pesoAGanhar = pesoNum < minHealthy ? minHealthy - pesoNum : 0;

    if (bmiScore < 18.5) {
      weightCategory = "Abaixo do peso";
      bmiClassification = "Déficit ponderal (< 18,5 kg/m²)";
    } else if (bmiScore < 25) {
      weightCategory = "Peso normal";
      bmiClassification = "Eutrofia / Faixa Saudável (18,5 – 24,9 kg/m²)";
    } else if (bmiScore < 30) {
      weightCategory = "Sobrepeso";
      bmiClassification = "Pré-obesidade (25,0 – 29,9 kg/m²)";
    } else if (bmiScore < 35) {
      weightCategory = "Obesidade Grau I";
      bmiClassification = "Obesidade Classe I (30,0 – 34,9 kg/m²)";
    } else if (bmiScore < 40) {
      weightCategory = "Obesidade Grau II";
      bmiClassification = "Obesidade Classe II (35,0 – 39,9 kg/m²)";
    } else {
      weightCategory = "Obesidade Grau III";
      bmiClassification = "Obesidade Classe III (≥ 40,0 kg/m²)";
    }

    if (objetivo === "perder") {
      recomendacao = pesoAPerder > 0
        ? `Para o objetivo de redução de peso, recomenda-se déficit calórico moderado, ingestão adequada de proteínas e exercícios regulares visando reduzir cerca de ${pesoAPerder.toFixed(1)} kg com acompanhamento profissional.`
        : "Seu peso já está dentro ou abaixo da faixa saudável; evite restrições severas e priorize tonificação muscular e equilíbrio nutricional.";
    } else if (objetivo === "ganhar") {
      recomendacao = pesoAGanhar > 0
        ? `Para o objetivo de ganho saudável, combine superávit calórico controlado com treino de força para ganhar aproximadamente ${pesoAGanhar.toFixed(1)} kg de massa magra.`
        : "Como você já atingiu ou superou o limite inferior saudável, foque em hipertrofia limpa e avaliação da composição corporal.";
    } else {
      recomendacao = "Para manutenção do peso saudável, mantenha alimentação rica em fibras, hidratação constante e pelo menos 150 minutos semanais de atividade física.";
    }
  }

  const handleReset = () => {
    setPeso("");
    setAltura("");
    setIdade("");
    setSexo("");
    setObjetivo("");
    setCopiado(false);
  };

  const handleCopy = () => {
    if (!tudoValido) return;
    const texto = `IMC (Feminino): ${bmiScore.toFixed(1)} kg/m² | Categoria: ${weightCategory} | Faixa Saudável: ${minHealthy.toFixed(1)} - ${maxHealthy.toFixed(1)} kg | Peso Ideal: ${idealWeight.toFixed(1)} kg`;
    navigator.clipboard?.writeText(texto);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  return (
    <section className="imc-feminino-1" aria-label="Calculadora de IMC Feminino: Calcular IMC Ideal e Tabela para Mulher">
      <div className="imc-feminino-2">
        <h1 className="imc-feminino-3">Calculadora de IMC Feminino: Calcular IMC Ideal e Tabela para Mulher</h1>

        <div className="imc-feminino-4">
          <form onSubmit={(e) => e.preventDefault()} noValidate>
            <div className="imc-feminino-5">
              <div className="imc-feminino-6">
                <label htmlFor="imc-feminino-peso" className="imc-feminino-7">Peso (kg)</label>
                <input
                  id="imc-feminino-peso"
                  type="number"
                  inputMode="decimal"
                  step="0.1"
                  placeholder="Ex: 65"
                  value={peso}
                  onChange={(e) => setPeso(e.target.value)}
                  className="imc-feminino-8"
                  aria-describedby="imc-feminino-peso-err"
                />
                <p id="imc-feminino-peso-err" className="imc-feminino-9" aria-live="polite">
                  {!pesoValido ? "Por favor, complete o seu peso atual em kg." : ""}
                </p>
              </div>

              <div className="imc-feminino-6">
                <label htmlFor="imc-feminino-altura" className="imc-feminino-7">Altura (cm)</label>
                <input
                  id="imc-feminino-altura"
                  type="number"
                  inputMode="decimal"
                  step="0.5"
                  placeholder="Ex: 168"
                  value={altura}
                  onChange={(e) => setAltura(e.target.value)}
                  className="imc-feminino-8"
                  aria-describedby="imc-feminino-altura-err"
                />
                <p id="imc-feminino-altura-err" className="imc-feminino-9" aria-live="polite">
                  {!alturaValida ? "Por favor, complete a sua altura em cm." : ""}
                </p>
              </div>

              <div className="imc-feminino-6">
                <label htmlFor="imc-feminino-idade" className="imc-feminino-7">Idade (anos)</label>
                <input
                  id="imc-feminino-idade"
                  type="number"
                  inputMode="numeric"
                  placeholder="Ex: 28"
                  value={idade}
                  onChange={(e) => setIdade(e.target.value)}
                  className="imc-feminino-8"
                  aria-describedby="imc-feminino-idade-err"
                />
                <p id="imc-feminino-idade-err" className="imc-feminino-9" aria-live="polite">
                  {!idadeValida ? "Por favor, complete a sua idade (18 a 120 anos)." : ""}
                </p>
              </div>

              <div className="imc-feminino-6">
                <label htmlFor="imc-feminino-sexo" className="imc-feminino-7">Sexo (Feminino)</label>
                <select
                  id="imc-feminino-sexo"
                  value={sexo}
                  onChange={(e) => setSexo(e.target.value)}
                  className="imc-feminino-8"
                  aria-describedby="imc-feminino-sexo-err"
                >
                  <option value="">Selecione o sexo</option>
                  <option value="feminino">Feminino</option>
                </select>
                <p id="imc-feminino-sexo-err" className="imc-feminino-9" aria-live="polite">
                  {!sexoValido ? "Por favor, complete selecionando Feminino." : ""}
                </p>
              </div>

              <div className="imc-feminino-6">
                <label htmlFor="imc-feminino-objetivo" className="imc-feminino-7">Objetivo</label>
                <select
                  id="imc-feminino-objetivo"
                  value={objetivo}
                  onChange={(e) => setObjetivo(e.target.value)}
                  className="imc-feminino-8"
                  aria-describedby="imc-feminino-obj-err"
                >
                  <option value="">Selecione seu objetivo</option>
                  <option value="manter">Manter peso saudável</option>
                  <option value="perder">Perder peso com saúde</option>
                  <option value="ganhar">Ganhar massa / peso</option>
                </select>
                <p id="imc-feminino-obj-err" className="imc-feminino-9" aria-live="polite">
                  {!objetivoValido ? "Por favor, complete selecionando o seu objetivo." : ""}
                </p>
              </div>
            </div>

            {(peso || altura || idade || sexo || objetivo) && (
              <div className="imc-feminino-10">
                <button type="button" onClick={handleReset} className="imc-feminino-11">
                  Limpar Campos
                </button>
              </div>
            )}
          </form>

          {tudoValido && (
            <div className="imc-feminino-12" role="region" aria-label="Resultados do IMC Feminino">
              <div className="imc-feminino-13">
                <div>
                  <span className="imc-feminino-18">BMI Score (Pontuação IMC)</span>
                  <div className="imc-feminino-14">{bmiScore.toFixed(1)} kg/m²</div>
                </div>
                <span className="imc-feminino-15">{weightCategory}</span>
              </div>

              <div className="imc-feminino-16">
                <div className="imc-feminino-17">
                  <span className="imc-feminino-18">Weight Category</span>
                  <span className="imc-feminino-19">{weightCategory}</span>
                </div>
                <div className="imc-feminino-17">
                  <span className="imc-feminino-18">Healthy Weight Range</span>
                  <span className="imc-feminino-19">{minHealthy.toFixed(1)} kg – {maxHealthy.toFixed(1)} kg</span>
                </div>
                <div className="imc-feminino-17">
                  <span className="imc-feminino-18">BMI Classification</span>
                  <span className="imc-feminino-19">{bmiClassification}</span>
                </div>
                <div className="imc-feminino-17">
                  <span className="imc-feminino-18">Peso Ideal Estimado</span>
                  <span className="imc-feminino-19">{idealWeight.toFixed(1)} kg</span>
                </div>
                <div className="imc-feminino-17">
                  <span className="imc-feminino-18">Diferença de Peso</span>
                  <span className="imc-feminino-19">{weightDiff > 0 ? `+${weightDiff.toFixed(1)}` : weightDiff.toFixed(1)} kg</span>
                </div>
                <div className="imc-feminino-17">
                  <span className="imc-feminino-18">Peso a Perder</span>
                  <span className="imc-feminino-19">{pesoAPerder.toFixed(1)} kg</span>
                </div>
                <div className="imc-feminino-17">
                  <span className="imc-feminino-18">Peso a Ganhar</span>
                  <span className="imc-feminino-19">{pesoAGanhar.toFixed(1)} kg</span>
                </div>
                <div className="imc-feminino-17">
                  <span className="imc-feminino-18">Recomendação Educativa</span>
                  <span className="imc-feminino-19">{recomendacao}</span>
                </div>
              </div>

              <div className="imc-feminino-34">
                <button type="button" onClick={handleCopy} className="imc-feminino-35">
                  Copiar Resultado
                </button>
                {copiado && <span className="imc-feminino-36" role="status">Copiado!</span>}
              </div>

              <p className="imc-feminino-20">
                <strong>Aviso Especial:</strong> A classificação geral do IMC destina-se apenas a adultos. Os resultados padrão não se aplicam a crianças ou mulheres grávidas.
              </p>
            </div>
          )}
        </div>

        <article className="imc-feminino-23">
          <p className="imc-feminino-24">
            A nossa ferramenta gratuita foi desenvolvida para quem procura <strong>calcular imc feminino, calculadora de imc feminino, calculadora do imc feminino, calculo do imc feminino, como calcular imc feminino</strong> de maneira instantânea, precisa e acessível em qualquer dispositivo. Com preenchimento automático imediato e interface limpa em português, você acompanha sua evolução corporal sem cadastros e com total privacidade no navegador.
          </p>
          <p className="imc-feminino-24">
            Ao utilizar este recurso educativo, os cálculos são processados em tempo real assim que todos os campos obrigatórios são preenchidos, apresentando indicadores completos de saúde, classificação detalhada e estimativas práticas para apoiar o diálogo com profissionais de nutrição e medicina preventiva.
          </p>

          <figure className="imc-feminino-25">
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
                Referência Educativa: Calculadora de IMC Feminino: Calcular IMC Ideal e Tabela para Mulher
              </text>
              <text x="340" y="122" textAnchor="middle" fontSize="11" fill="#4b5563">
                Fórmula padrão: Peso (kg) ÷ Altura² (m²) • Avalie sempre com orientação clínica individualizada
              </text>
            </svg>
            <figcaption className="imc-feminino-26">
              Guia visual das faixas de referência utilizadas na avaliação antropométrica e acompanhamento nutricional.
            </figcaption>
          </figure>

          <h2 className="imc-feminino-27">Como Usar a Ferramenta: Calcular imc feminino Passo a Passo</h2>
          <p className="imc-feminino-24">
            Para obter resultados confiáveis relacionados a <strong>imc feminino, imc mulher, calculo imc mulher, calculo do imc mulher</strong>, basta informar os dados solicitados nos campos acima usando medidas recentes em quilogramas e centímetros. Nenhum valor padrão é inserido previamente para evitar leituras equivocadas, garantindo que cada cálculo reflita exclusivamente a sua realidade atual.
          </p>
          <p className="imc-feminino-24">
            Assim que o último campo obrigatório for completado, o painel de resultados exibe automaticamente o índice calculado, a faixa saudável estimada e a variação necessária para atingir o equilíbrio recomendado sem necessidade de clicar em botões adicionais.
          </p>

          <h2 className="imc-feminino-27">Principais Recursos e Precisão em Calculadora de imc feminino</h2>
          <p className="imc-feminino-24">
            Nossa plataforma cobre de forma abrangente tópicos essenciais como <strong>imc da mulher, imc para mulher, imc calculadora mulher, imc calcular mulher</strong>, oferecendo feedback visual imediato, alertas de preenchimento claro em cada campo e métricas detalhadas que ajudam a compreender a relação entre estatura e massa corporal.
          </p>
          <p className="imc-feminino-24">
            Além do cálculo instantâneo, você pode copiar o resumo completo dos seus resultados com um toque ou reiniciar todos os campos rapidamente para realizar novas simulações para familiares ou acompanhamento periódico.
          </p>

          <h2 className="imc-feminino-27">Exemplos Práticos e Interpretação de Calculadora do imc feminino</h2>
          <p className="imc-feminino-24">
            Na prática clínica e educativa, compreender <strong>imc ideal mulher, imc ideal para mulher, tabela imc feminino, imc tabela feminino</strong> permite identificar tanto situações de déficit nutricional quanto cenários de excesso de peso que merecem atenção preventiva. Por exemplo, alterações moderadas na alimentação e na rotina de exercícios aeróbicos e de força costumam produzir melhorias consistentes ao longo das semanas.
          </p>
          <p className="imc-feminino-24">
            Contudo, lembre-se de que fórmulas baseadas apenas em peso e altura não distinguem massa muscular magra de tecido adiposo, nem substituem exames laboratoriais, bioimpedância ou avaliação médica individualizada.
          </p>

          <h2 className="imc-feminino-27">Boas Práticas de Saúde e Acompanhamento: Imc tabela feminina</h2>
          <p className="imc-feminino-24">
            Ao consultar regularmente indicadores como <strong>imc feminino tabela, imc tabela feminina</strong>, mantenha o foco em hábitos sustentáveis: priorize alimentos in natura, hidratação adequada ao longo do dia, sono reparador e acompanhamento profissional periódico.
          </p>
          <p className="imc-feminino-24">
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

        <section className="imc-feminino-28" aria-label="Perguntas Frequentes">
          <h2 className="imc-feminino-29">Perguntas Frequentes (FAQ)</h2>
          {ptCalculadoraDoImcFemininoFaqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="imc-feminino-30">
                <h3 className="imc-feminino-31">
                  <button
                    type="button"
                    className="imc-feminino-32"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.question}</span>
                    <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && <div className="imc-feminino-33">{item.answer}</div>}
              </div>
            );
          })}
        </section>
      </div>
    </section>
  );
}
