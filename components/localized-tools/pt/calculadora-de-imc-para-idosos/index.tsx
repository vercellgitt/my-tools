"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { ptCalculadoraDeImcParaIdososFaqs } from "./faq";

export default function CalculadoraDeImcParaIdososTool() {
  const [peso, setPeso] = useState<string>("");
  const [altura, setAltura] = useState<string>("");
  const [idade, setIdade] = useState<string>("");
  const [sexo, setSexo] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copiado, setCopiado] = useState<boolean>(false);

  const pesoNum = parseFloat(peso);
  const alturaNum = parseFloat(altura);
  const idadeNum = parseInt(idade, 10);

  const pesoValido = !isNaN(pesoNum) && pesoNum > 20 && pesoNum < 350;
  const alturaValida = !isNaN(alturaNum) && alturaNum > 100 && alturaNum < 240;
  const idadeValida = !isNaN(idadeNum) && idadeNum >= 60 && idadeNum <= 120;
  const sexoValido = sexo === "masculino" || sexo === "feminino";

  const tudoValido = pesoValido && alturaValida && idadeValida && sexoValido;

  let bmiScore = 0;
  let weightCategory = "";
  let bmiClassification = "";
  let minHealthy = 0;
  let maxHealthy = 0;
  let idealWeight = 0;
  let weightDiff = 0;
  let faixaReferencia = "";
  let recomendacao = "";

  if (tudoValido) {
    const alturaM = alturaNum / 100;
    bmiScore = pesoNum / (alturaM * alturaM);
    minHealthy = 22.0 * alturaM * alturaM;
    maxHealthy = 27.0 * alturaM * alturaM;
    idealWeight = 24.5 * alturaM * alturaM;
    weightDiff = pesoNum - idealWeight;
    faixaReferencia = "22,0 a 27,0 kg/m² (Referência Geriátrica Lipschitz / OPAS)";

    if (bmiScore < 22.0) {
      weightCategory = "Baixo peso no idoso";
      bmiClassification = "Déficit Nutricional / Baixo Peso (< 22,0 kg/m²)";
      recomendacao = "Atenção ao risco de desnutrição e perda de massa muscular (sarcopenia). Consulte médico ou nutricionista para reforço proteico e energético.";
    } else if (bmiScore <= 27.0) {
      weightCategory = "Peso adequado (Eutrofia sênior)";
      bmiClassification = "Normalidade para Idosos (22,0 a 27,0 kg/m²)";
      recomendacao = "Excelente faixa de proteção nutricional na terceira idade. Mantenha alimentação equilibrada, boa hidratação e exercícios de força e equilíbrio.";
    } else if (bmiScore < 30.0) {
      weightCategory = "Sobrepeso leve";
      bmiClassification = "Sobrepeso Geriátrico (27,1 a 29,9 kg/m²)";
      recomendacao = "Monitorar pressão arterial, glicemia e mobilidade articular, priorizando qualidade alimentar sem restrições bruscas que reduzam massa magra.";
    } else {
      weightCategory = "Obesidade no idoso";
      bmiClassification = "Obesidade Geriátrica (≥ 30,0 kg/m²)";
      recomendacao = "Recomenda-se acompanhamento geriátrico e nutricional individualizado para preservar a massa muscular e reduzir sobrecarga metabólica e articular.";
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
    const texto = `IMC Idoso (${idadeNum} anos): ${bmiScore.toFixed(1)} kg/m² | Categoria: ${weightCategory} | Faixa Saudável Sênior: ${minHealthy.toFixed(1)} - ${maxHealthy.toFixed(1)} kg`;
    navigator.clipboard?.writeText(texto);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  return (
    <section className="imc-idosos-1" aria-label="Calculadora de IMC para Idosos: Faixa de Normalidade e Peso Saudável">
      <div className="imc-idosos-2">
        <h1 className="imc-idosos-3">Calculadora de IMC para Idosos: Faixa de Normalidade e Peso Saudável</h1>

        <div className="imc-idosos-4">
          <form onSubmit={(e) => e.preventDefault()} noValidate>
            <div className="imc-idosos-5">
              <div className="imc-idosos-6">
                <label htmlFor="imc-idosos-peso" className="imc-idosos-7">Peso (kg)</label>
                <input
                  id="imc-idosos-peso"
                  type="number"
                  inputMode="decimal"
                  step="0.1"
                  placeholder="Ex: 68"
                  value={peso}
                  onChange={(e) => setPeso(e.target.value)}
                  className="imc-idosos-8"
                  aria-describedby="imc-idosos-peso-err"
                />
                <p id="imc-idosos-peso-err" className="imc-idosos-9" aria-live="polite">
                  {!pesoValido ? "Por favor, complete o seu peso em kg." : ""}
                </p>
              </div>

              <div className="imc-idosos-6">
                <label htmlFor="imc-idosos-altura" className="imc-idosos-7">Altura (cm)</label>
                <input
                  id="imc-idosos-altura"
                  type="number"
                  inputMode="decimal"
                  step="0.5"
                  placeholder="Ex: 165"
                  value={altura}
                  onChange={(e) => setAltura(e.target.value)}
                  className="imc-idosos-8"
                  aria-describedby="imc-idosos-altura-err"
                />
                <p id="imc-idosos-altura-err" className="imc-idosos-9" aria-live="polite">
                  {!alturaValida ? "Por favor, complete a sua altura em cm." : ""}
                </p>
              </div>

              <div className="imc-idosos-6">
                <label htmlFor="imc-idosos-idade" className="imc-idosos-7">Idade (anos — 60 ou mais)</label>
                <input
                  id="imc-idosos-idade"
                  type="number"
                  inputMode="numeric"
                  placeholder="Ex: 68"
                  value={idade}
                  onChange={(e) => setIdade(e.target.value)}
                  className="imc-idosos-8"
                  aria-describedby="imc-idosos-idade-err"
                />
                <p id="imc-idosos-idade-err" className="imc-idosos-9" aria-live="polite">
                  {!idadeValida ? "Por favor, complete a idade sênior (60 a 120 anos)." : ""}
                </p>
              </div>

              <div className="imc-idosos-6">
                <label htmlFor="imc-idosos-sexo" className="imc-idosos-7">Sexo</label>
                <select
                  id="imc-idosos-sexo"
                  value={sexo}
                  onChange={(e) => setSexo(e.target.value)}
                  className="imc-idosos-8"
                  aria-describedby="imc-idosos-sexo-err"
                >
                  <option value="">Selecione o sexo</option>
                  <option value="masculino">Masculino</option>
                  <option value="feminino">Feminino</option>
                </select>
                <p id="imc-idosos-sexo-err" className="imc-idosos-9" aria-live="polite">
                  {!sexoValido ? "Por favor, complete selecionando o sexo." : ""}
                </p>
              </div>
            </div>

            {(peso || altura || idade || sexo) && (
              <div className="imc-idosos-10">
                <button type="button" onClick={handleReset} className="imc-idosos-11">
                  Limpar Campos
                </button>
              </div>
            )}
          </form>

          {tudoValido && (
            <div className="imc-idosos-12" role="region" aria-label="Resultados do IMC para Idosos">
              <div className="imc-idosos-13">
                <div>
                  <span className="imc-idosos-18">BMI Score (Pontuação IMC Sênior)</span>
                  <div className="imc-idosos-14">{bmiScore.toFixed(1)} kg/m²</div>
                </div>
                <span className="imc-idosos-15">{weightCategory}</span>
              </div>

              <div className="imc-idosos-16">
                <div className="imc-idosos-17">
                  <span className="imc-idosos-18">Weight Category</span>
                  <span className="imc-idosos-19">{weightCategory}</span>
                </div>
                <div className="imc-idosos-17">
                  <span className="imc-idosos-18">Healthy Weight Range (Idoso)</span>
                  <span className="imc-idosos-19">{minHealthy.toFixed(1)} kg – {maxHealthy.toFixed(1)} kg</span>
                </div>
                <div className="imc-idosos-17">
                  <span className="imc-idosos-18">BMI Classification</span>
                  <span className="imc-idosos-19">{bmiClassification}</span>
                </div>
                <div className="imc-idosos-17">
                  <span className="imc-idosos-18">Peso Ideal Estimado</span>
                  <span className="imc-idosos-19">{idealWeight.toFixed(1)} kg</span>
                </div>
                <div className="imc-idosos-17">
                  <span className="imc-idosos-18">Diferença de Peso</span>
                  <span className="imc-idosos-19">{weightDiff > 0 ? `+${weightDiff.toFixed(1)}` : weightDiff.toFixed(1)} kg</span>
                </div>
                <div className="imc-idosos-17">
                  <span className="imc-idosos-18">Faixa de Referência</span>
                  <span className="imc-idosos-19">{faixaReferencia}</span>
                </div>
                <div className="imc-idosos-17">
                  <span className="imc-idosos-18">Recomendação Educativa</span>
                  <span className="imc-idosos-19">{recomendacao}</span>
                </div>
              </div>

              <div className="imc-idosos-34">
                <button type="button" onClick={handleCopy} className="imc-idosos-35">
                  Copiar Resultado
                </button>
                {copiado && <span className="imc-idosos-36" role="status">Copiado!</span>}
              </div>

              <p className="imc-idosos-20">
                <strong>Aviso Especial:</strong> Para pessoas idosas (60+ anos), adota-se faixa de referência geriátrica específica (22,0 a 27,0 kg/m²), pois o baixo peso aumenta o risco de fragilidade e sarcopenia.
              </p>
            </div>
          )}
        </div>

        <article className="imc-idosos-23">
          <p className="imc-idosos-24">
            A nossa ferramenta gratuita foi desenvolvida para quem procura <strong>imc idoso, imc ideal, imc normalidade, faixa do imc, faixa imc</strong> de maneira instantânea, precisa e acessível em qualquer dispositivo. Com preenchimento automático imediato e interface limpa em português, você acompanha sua evolução corporal sem cadastros e com total privacidade no navegador.
          </p>
          <p className="imc-idosos-24">
            Ao utilizar este recurso educativo, os cálculos são processados em tempo real assim que todos os campos obrigatórios são preenchidos, apresentando indicadores completos de saúde, classificação detalhada e estimativas práticas para apoiar o diálogo com profissionais de nutrição e medicina preventiva.
          </p>

          <figure className="imc-idosos-25">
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
                Referência Educativa: Calculadora de IMC para Idosos: Faixa de Normalidade e Peso Saudável
              </text>
              <text x="340" y="122" textAnchor="middle" fontSize="11" fill="#4b5563">
                Fórmula padrão: Peso (kg) ÷ Altura² (m²) • Avalie sempre com orientação clínica individualizada
              </text>
            </svg>
            <figcaption className="imc-idosos-26">
              Guia visual das faixas de referência utilizadas na avaliação antropométrica e acompanhamento nutricional.
            </figcaption>
          </figure>

          <h2 className="imc-idosos-27">Como Usar a Ferramenta: Imc idoso Passo a Passo</h2>
          <p className="imc-idosos-24">
            Para obter resultados confiáveis relacionados a <strong>imc valor, valor de imc</strong>, basta informar os dados solicitados nos campos acima usando medidas recentes em quilogramas e centímetros. Nenhum valor padrão é inserido previamente para evitar leituras equivocadas, garantindo que cada cálculo reflita exclusivamente a sua realidade atual.
          </p>
          <p className="imc-idosos-24">
            Assim que o último campo obrigatório for completado, o painel de resultados exibe automaticamente o índice calculado, a faixa saudável estimada e a variação necessária para atingir o equilíbrio recomendado sem necessidade de clicar em botões adicionais.
          </p>

          <h2 className="imc-idosos-27">Principais Recursos e Precisão em Imc ideal</h2>
          <p className="imc-idosos-24">
            Nossa plataforma cobre de forma abrangente tópicos essenciais como <strong>classificação imc, imc classificação</strong>, oferecendo feedback visual imediato, alertas de preenchimento claro em cada campo e métricas detalhadas que ajudam a compreender a relação entre estatura e massa corporal.
          </p>
          <p className="imc-idosos-24">
            Além do cálculo instantâneo, você pode copiar o resumo completo dos seus resultados com um toque ou reiniciar todos os campos rapidamente para realizar novas simulações para familiares ou acompanhamento periódico.
          </p>

          <h2 className="imc-idosos-27">Exemplos Práticos e Interpretação de Imc normalidade</h2>
          <p className="imc-idosos-24">
            Na prática clínica e educativa, compreender <strong>imc sobrepeso, imc obesidade</strong> permite identificar tanto situações de déficit nutricional quanto cenários de excesso de peso que merecem atenção preventiva. Por exemplo, alterações moderadas na alimentação e na rotina de exercícios aeróbicos e de força costumam produzir melhorias consistentes ao longo das semanas.
          </p>
          <p className="imc-idosos-24">
            Contudo, lembre-se de que fórmulas baseadas apenas em peso e altura não distinguem massa muscular magra de tecido adiposo, nem substituem exames laboratoriais, bioimpedância ou avaliação médica individualizada.
          </p>

          <h2 className="imc-idosos-27">Boas Práticas de Saúde e Acompanhamento: Imc obesos</h2>
          <p className="imc-idosos-24">
            Ao consultar regularmente indicadores como <strong>imc obesos</strong>, mantenha o foco em hábitos sustentáveis: priorize alimentos in natura, hidratação adequada ao longo do dia, sono reparador e acompanhamento profissional periódico.
          </p>
          <p className="imc-idosos-24">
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
              <a href="/pt/calculadora-de-imc-na-gravidez">Calculadora de IMC na Gravidez</a>
              <a href="/pt/calculadora-de-peso-ideal">Calculadora de Peso Ideal</a>
              <a href="/pt/tabela-de-imc-e-classificacao">Tabela de IMC e Classificação</a>
              `),
            }}
          />
        </div>

        <section className="imc-idosos-28" aria-label="Perguntas Frequentes">
          <h2 className="imc-idosos-29">Perguntas Frequentes (FAQ)</h2>
          {ptCalculadoraDeImcParaIdososFaqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="imc-idosos-30">
                <h3 className="imc-idosos-31">
                  <button
                    type="button"
                    className="imc-idosos-32"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.question}</span>
                    <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && <div className="imc-idosos-33">{item.answer}</div>}
              </div>
            );
          })}
        </section>
      </div>
    </section>
  );
}
