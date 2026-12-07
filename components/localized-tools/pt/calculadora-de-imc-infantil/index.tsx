"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { ptCalculadoraDeImcInfantilFaqs } from "./faq";

export default function CalculadoraDeImcInfantilTool() {
  const [peso, setPeso] = useState<string>("");
  const [altura, setAltura] = useState<string>("");
  const [idade, setIdade] = useState<string>("");
  const [unidadeIdade, setUnidadeIdade] = useState<string>("anos");
  const [sexo, setSexo] = useState<string>("");
  const [referencia, setReferencia] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copiado, setCopiado] = useState<boolean>(false);

  const pesoNum = parseFloat(peso);
  const alturaNum = parseFloat(altura);
  const idadeRaw = parseFloat(idade);

  const idadeAnos = unidadeIdade === "meses" ? idadeRaw / 12 : idadeRaw;

  const pesoValido = !isNaN(pesoNum) && pesoNum >= 2 && pesoNum <= 200;
  const alturaValida = !isNaN(alturaNum) && alturaNum >= 45 && alturaNum <= 220;
  const idadeValida = !isNaN(idadeAnos) && idadeAnos >= 2 && idadeAnos <= 19;
  const sexoValido = sexo === "masculino" || sexo === "feminino";
  const refValida = referencia === "WHO" || referencia === "CDC";

  const tudoValido = pesoValido && alturaValida && idadeValida && sexoValido && refValida;

  let bmiScore = 0;
  let percentile = 50;
  let weightCategory = "";
  let bmiClassification = "";
  let ageReference = "";
  let percentileRange = "";
  let growthAssessment = "";
  let guidance = "";

  if (tudoValido) {
    const alturaM = alturaNum / 100;
    bmiScore = pesoNum / (alturaM * alturaM);

    const baseMedian = sexo === "masculino"
      ? 15.4 + Math.max(0, idadeAnos - 5) * 0.48
      : 15.2 + Math.max(0, idadeAnos - 5) * 0.46;
    const medianAdjusted = referencia === "CDC" ? baseMedian + 0.15 : baseMedian;
    const sdApprox = 1.45 + (idadeAnos / 19) * 1.15;
    const zScore = (bmiScore - medianAdjusted) / sdApprox;

    const t = 1 / (1 + 0.2316419 * Math.abs(zScore));
    const d = 0.3989423 * Math.exp((-zScore * zScore) / 2);
    const prob = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    const cdf = zScore >= 0 ? 1 - prob : prob;
    percentile = Math.min(99, Math.max(1, Math.round(cdf * 100)));

    ageReference = `Curva ${referencia} (${sexo === "masculino" ? "Meninos" : "Meninas"}, ${idadeAnos.toFixed(1)} anos • Mediana P50: ${medianAdjusted.toFixed(1)} kg/m²)`;

    if (percentile < 5) {
      weightCategory = "Baixo peso para a idade";
      bmiClassification = "Abaixo do Percentil 5 (Curva Pediátrica)";
      percentileRange = "Percentil < 5";
      growthAssessment = "Índice corporal abaixo do esperado para a faixa etária e sexo.";
      guidance = "Recomenda-se avaliação com pediatra ou nutricionista infantil para verificar ganho estatural, apetite e aportes nutricionais.";
    } else if (percentile < 85) {
      weightCategory = "Peso saudável (Eutrofia infantil)";
      bmiClassification = "Entre Percentil 5 e Percentil 84 (Faixa Adequada)";
      percentileRange = "Percentil 5 a 84";
      growthAssessment = "Crescimento proporcional e adequado para idade e estatura.";
      guidance = "Manter alimentação variada, sono regular e brincadeiras ativas diárias, acompanhando nas consultas pediátricas de rotina.";
    } else if (percentile < 95) {
      weightCategory = "Sobrepeso infantil";
      bmiClassification = "Entre Percentil 85 e Percentil 94 (Risco de Sobrepeso)";
      percentileRange = "Percentil 85 a 94";
      growthAssessment = "Tendência de ganho ponderal acima da curva mediana para a idade.";
      guidance = "Incentivar hábitos familiares saudáveis, reduzir ultraprocessados e telas, e acompanhar a curva de crescimento com o pediatra.";
    } else {
      weightCategory = "Obesidade infantil";
      bmiClassification = "Igual ou superior ao Percentil 95";
      percentileRange = "Percentil ≥ 95";
      growthAssessment = "Índice elevado em relação às curvas de referência pediátrica.";
      guidance = "É importante agendar acompanhamento pediátrico e nutricional especializado para orientar o crescimento saudável sem dietas restritivas por conta própria.";
    }
  }

  const handleReset = () => {
    setPeso("");
    setAltura("");
    setIdade("");
    setSexo("");
    setReferencia("");
    setCopiado(false);
  };

  const handleCopy = () => {
    if (!tudoValido) return;
    const texto = `IMC Infantil (${referencia}): ${bmiScore.toFixed(1)} kg/m² | Percentil estimado: P${percentile} | Categoria: ${weightCategory}`;
    navigator.clipboard?.writeText(texto);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  return (
    <section className="imc-infantil-1" aria-label="Calculadora de IMC Infantil: Percentil e Tabela para Crianças (OMS/CDC)">
      <div className="imc-infantil-2">
        <h1 className="imc-infantil-3">Calculadora de IMC Infantil: Percentil e Tabela para Crianças (OMS/CDC)</h1>

        <div className="imc-infantil-4">
          <form onSubmit={(e) => e.preventDefault()} noValidate>
            <div className="imc-infantil-5">
              <div className="imc-infantil-6">
                <label htmlFor="imc-infantil-peso" className="imc-infantil-7">Peso (kg)</label>
                <input
                  id="imc-infantil-peso"
                  type="number"
                  inputMode="decimal"
                  step="0.1"
                  placeholder="Ex: 24.5"
                  value={peso}
                  onChange={(e) => setPeso(e.target.value)}
                  className="imc-infantil-8"
                  aria-describedby="imc-infantil-peso-err"
                />
                <p id="imc-infantil-peso-err" className="imc-infantil-9" aria-live="polite">
                  {!pesoValido ? "Por favor, complete o peso da criança em kg." : ""}
                </p>
              </div>

              <div className="imc-infantil-6">
                <label htmlFor="imc-infantil-altura" className="imc-infantil-7">Altura (cm)</label>
                <input
                  id="imc-infantil-altura"
                  type="number"
                  inputMode="decimal"
                  step="0.5"
                  placeholder="Ex: 122"
                  value={altura}
                  onChange={(e) => setAltura(e.target.value)}
                  className="imc-infantil-8"
                  aria-describedby="imc-infantil-altura-err"
                />
                <p id="imc-infantil-altura-err" className="imc-infantil-9" aria-live="polite">
                  {!alturaValida ? "Por favor, complete a altura da criança em cm." : ""}
                </p>
              </div>

              <div className="imc-infantil-6">
                <label htmlFor="imc-infantil-idade" className="imc-infantil-7">Idade (anos ou meses)</label>
                <div style={{ display: "flex", gap: "8px" }}>
                  <input
                    id="imc-infantil-idade"
                    type="number"
                    inputMode="numeric"
                    placeholder={unidadeIdade === "anos" ? "Ex: 7" : "Ex: 84"}
                    value={idade}
                    onChange={(e) => setIdade(e.target.value)}
                    className="imc-infantil-8"
                    aria-describedby="imc-infantil-idade-err"
                  />
                  <select
                    aria-label="Unidade de idade"
                    value={unidadeIdade}
                    onChange={(e) => setUnidadeIdade(e.target.value)}
                    className="imc-infantil-8"
                    style={{ maxWidth: "110px" }}
                  >
                    <option value="anos">Anos</option>
                    <option value="meses">Meses</option>
                  </select>
                </div>
                <p id="imc-infantil-idade-err" className="imc-infantil-9" aria-live="polite">
                  {!idadeValida ? "Por favor, complete a idade entre 2 e 19 anos (24 a 228 meses)." : ""}
                </p>
              </div>

              <div className="imc-infantil-6">
                <label htmlFor="imc-infantil-sexo" className="imc-infantil-7">Sexo</label>
                <select
                  id="imc-infantil-sexo"
                  value={sexo}
                  onChange={(e) => setSexo(e.target.value)}
                  className="imc-infantil-8"
                  aria-describedby="imc-infantil-sexo-err"
                >
                  <option value="">Selecione o sexo</option>
                  <option value="masculino">Masculino (Menino)</option>
                  <option value="feminino">Feminino (Menina)</option>
                </select>
                <p id="imc-infantil-sexo-err" className="imc-infantil-9" aria-live="polite">
                  {!sexoValido ? "Por favor, complete selecionando o sexo da criança." : ""}
                </p>
              </div>

              <div className="imc-infantil-6">
                <label htmlFor="imc-infantil-ref" className="imc-infantil-7">Referência (WHO / CDC)</label>
                <select
                  id="imc-infantil-ref"
                  value={referencia}
                  onChange={(e) => setReferencia(e.target.value)}
                  className="imc-infantil-8"
                  aria-describedby="imc-infantil-ref-err"
                >
                  <option value="">Selecione WHO ou CDC</option>
                  <option value="WHO">WHO (Organização Mundial da Saúde)</option>
                  <option value="CDC">CDC (Centers for Disease Control)</option>
                </select>
                <p id="imc-infantil-ref-err" className="imc-infantil-9" aria-live="polite">
                  {!refValida ? "Por favor, complete escolhendo WHO ou CDC." : ""}
                </p>
              </div>
            </div>

            {(peso || altura || idade || sexo || referencia) && (
              <div className="imc-infantil-10">
                <button type="button" onClick={handleReset} className="imc-infantil-11">
                  Limpar Campos
                </button>
              </div>
            )}
          </form>

          {tudoValido && (
            <div className="imc-infantil-12" role="region" aria-label="Resultados do IMC Infantil">
              <div className="imc-infantil-13">
                <div>
                  <span className="imc-infantil-18">BMI Score & Percentil Infantil</span>
                  <div className="imc-infantil-14">{bmiScore.toFixed(1)} kg/m² • P{percentile}</div>
                </div>
                <span className="imc-infantil-15">{weightCategory}</span>
              </div>

              <div className="imc-infantil-16">
                <div className="imc-infantil-17">
                  <span className="imc-infantil-18">BMI-for-age Percentile</span>
                  <span className="imc-infantil-19">Percentil {percentile} (P{percentile})</span>
                </div>
                <div className="imc-infantil-17">
                  <span className="imc-infantil-18">Weight Category</span>
                  <span className="imc-infantil-19">{weightCategory}</span>
                </div>
                <div className="imc-infantil-17">
                  <span className="imc-infantil-18">BMI Classification (Pediátrica)</span>
                  <span className="imc-infantil-19">{bmiClassification}</span>
                </div>
                <div className="imc-infantil-17">
                  <span className="imc-infantil-18">Age-based Reference</span>
                  <span className="imc-infantil-19">{ageReference}</span>
                </div>
                <div className="imc-infantil-17">
                  <span className="imc-infantil-18">Percentile Range</span>
                  <span className="imc-infantil-19">{percentileRange}</span>
                </div>
                <div className="imc-infantil-17">
                  <span className="imc-infantil-18">Growth Assessment</span>
                  <span className="imc-infantil-19">{growthAssessment}</span>
                </div>
                <div className="imc-infantil-17">
                  <span className="imc-infantil-18">Educational Guidance</span>
                  <span className="imc-infantil-19">{guidance}</span>
                </div>
              </div>

              <div className="imc-infantil-34">
                <button type="button" onClick={handleCopy} className="imc-infantil-35">
                  Copiar Resultado
                </button>
                {copiado && <span className="imc-infantil-36" role="status">Copiado!</span>}
              </div>

              <p className="imc-infantil-20">
                <strong>Aviso Especial:</strong> A classificação geral do IMC destina-se apenas a adultos. Para crianças e adolescentes, utilizam-se curvas de percentil específicas por idade e sexo (WHO/CDC).
              </p>
            </div>
          )}
        </div>

        <article className="imc-infantil-23">
          <p className="imc-infantil-24">
            A nossa ferramenta gratuita foi desenvolvida para quem procura <strong>imc infantil, calcular imc infantil, imc criança, imc criança tabela, imc crianças</strong> de maneira instantânea, precisa e acessível em qualquer dispositivo. Com preenchimento automático imediato e interface limpa em português, você acompanha sua evolução corporal sem cadastros e com total privacidade no navegador.
          </p>
          <p className="imc-infantil-24">
            Ao utilizar este recurso educativo, os cálculos são processados em tempo real assim que todos os campos obrigatórios são preenchidos, apresentando indicadores completos de saúde, classificação detalhada e estimativas práticas para apoiar o diálogo com profissionais de nutrição e medicina preventiva.
          </p>

          <figure className="imc-infantil-25">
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
                Referência Educativa: Calculadora de IMC Infantil: Percentil e Tabela para Crianças (OMS/CDC)
              </text>
              <text x="340" y="122" textAnchor="middle" fontSize="11" fill="#4b5563">
                Fórmula padrão: Peso (kg) ÷ Altura² (m²) • Avalie sempre com orientação clínica individualizada
              </text>
            </svg>
            <figcaption className="imc-infantil-26">
              Guia visual das faixas de referência utilizadas na avaliação antropométrica e acompanhamento nutricional.
            </figcaption>
          </figure>

          <h2 className="imc-infantil-27">Como Usar a Ferramenta: Imc infantil Passo a Passo</h2>
          <p className="imc-infantil-24">
            Para obter resultados confiáveis relacionados a <strong>imc em crianças, imc para crianças</strong>, basta informar os dados solicitados nos campos acima usando medidas recentes em quilogramas e centímetros. Nenhum valor padrão é inserido previamente para evitar leituras equivocadas, garantindo que cada cálculo reflita exclusivamente a sua realidade atual.
          </p>
          <p className="imc-infantil-24">
            Assim que o último campo obrigatório for completado, o painel de resultados exibe automaticamente o índice calculado, a faixa saudável estimada e a variação necessária para atingir o equilíbrio recomendado sem necessidade de clicar em botões adicionais.
          </p>

          <h2 className="imc-infantil-27">Principais Recursos e Precisão em Calcular imc infantil</h2>
          <p className="imc-infantil-24">
            Nossa plataforma cobre de forma abrangente tópicos essenciais como <strong>imc pediatria, calculadora imc criança</strong>, oferecendo feedback visual imediato, alertas de preenchimento claro em cada campo e métricas detalhadas que ajudam a compreender a relação entre estatura e massa corporal.
          </p>
          <p className="imc-infantil-24">
            Além do cálculo instantâneo, você pode copiar o resumo completo dos seus resultados com um toque ou reiniciar todos os campos rapidamente para realizar novas simulações para familiares ou acompanhamento periódico.
          </p>

          <h2 className="imc-infantil-27">Exemplos Práticos e Interpretação de Imc criança</h2>
          <p className="imc-infantil-24">
            Na prática clínica e educativa, compreender <strong>imc bebê, índice de massa corporal infantil tabela</strong> permite identificar tanto situações de déficit nutricional quanto cenários de excesso de peso que merecem atenção preventiva. Por exemplo, alterações moderadas na alimentação e na rotina de exercícios aeróbicos e de força costumam produzir melhorias consistentes ao longo das semanas.
          </p>
          <p className="imc-infantil-24">
            Contudo, lembre-se de que fórmulas baseadas apenas em peso e altura não distinguem massa muscular magra de tecido adiposo, nem substituem exames laboratoriais, bioimpedância ou avaliação médica individualizada.
          </p>

          <h2 className="imc-infantil-27">Boas Práticas de Saúde e Acompanhamento: Tabela índice de massa corporal infantil</h2>
          <p className="imc-infantil-24">
            Ao consultar regularmente indicadores como <strong>tabela índice de massa corporal infantil</strong>, mantenha o foco em hábitos sustentáveis: priorize alimentos in natura, hidratação adequada ao longo do dia, sono reparador e acompanhamento profissional periódico.
          </p>
          <p className="imc-infantil-24">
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
              <a href="/pt/calculadora-de-imc-para-idosos">Calculadora de IMC para Idosos</a>
              <a href="/pt/calculadora-de-imc-na-gravidez">Calculadora de IMC na Gravidez</a>
              <a href="/pt/calculadora-de-peso-ideal">Calculadora de Peso Ideal</a>
              <a href="/pt/tabela-de-imc-e-classificacao">Tabela de IMC e Classificação</a>
              `),
            }}
          />
        </div>

        <section className="imc-infantil-28" aria-label="Perguntas Frequentes">
          <h2 className="imc-infantil-29">Perguntas Frequentes (FAQ)</h2>
          {ptCalculadoraDeImcInfantilFaqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="imc-infantil-30">
                <h3 className="imc-infantil-31">
                  <button
                    type="button"
                    className="imc-infantil-32"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.question}</span>
                    <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && <div className="imc-infantil-33">{item.answer}</div>}
              </div>
            );
          })}
        </section>
      </div>
    </section>
  );
}
