"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { ptTabelaDeImcEClassificacaoFaqs } from "./faq";

export default function TabelaDeImcEClassificacaoTool() {
  const [peso, setPeso] = useState<string>("");
  const [altura, setAltura] = useState<string>("");
  const [sexo, setSexo] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copiado, setCopiado] = useState<boolean>(false);

  const pesoNum = parseFloat(peso);
  const alturaNum = parseFloat(altura);

  const pesoValido = !isNaN(pesoNum) && pesoNum > 10 && pesoNum < 500;
  const alturaValida = !isNaN(alturaNum) && alturaNum > 50 && alturaNum < 270;
  const sexoValido = sexo === "masculino" || sexo === "feminino";

  const tudoValido = pesoValido && alturaValida && sexoValido;

  let bmiScore = 0;
  let weightCategory = "";
  let bmiClassification = "";
  let minHealthy = 0;
  let maxHealthy = 0;
  let faixaImcAtual = "";
  let categoriasPersonalizadas: { id: string; nome: string; faixa: string; pesoIntervalo: string; ativo: boolean }[] = [];

  if (tudoValido) {
    const alturaM = alturaNum / 100;
    const h2 = alturaM * alturaM;
    bmiScore = pesoNum / h2;
    minHealthy = 18.5 * h2;
    maxHealthy = 24.9 * h2;

    const p185 = (18.5 * h2).toFixed(1);
    const p249 = (24.9 * h2).toFixed(1);
    const p250 = (25.0 * h2).toFixed(1);
    const p299 = (29.9 * h2).toFixed(1);
    const p300 = (30.0 * h2).toFixed(1);
    const p349 = (34.9 * h2).toFixed(1);
    const p350 = (35.0 * h2).toFixed(1);
    const p399 = (39.9 * h2).toFixed(1);
    const p400 = (40.0 * h2).toFixed(1);

    if (bmiScore < 18.5) {
      weightCategory = "Abaixo do peso";
      bmiClassification = "Magreza (< 18,5 kg/m²)";
      faixaImcAtual = "Menor que 18,5 kg/m²";
    } else if (bmiScore < 25.0) {
      weightCategory = "Peso normal";
      bmiClassification = "Eutrofia / Normalidade (18,5 – 24,9 kg/m²)";
      faixaImcAtual = "18,5 a 24,9 kg/m²";
    } else if (bmiScore < 30.0) {
      weightCategory = "Sobrepeso";
      bmiClassification = "Pré-obesidade / Sobrepeso (25,0 – 29,9 kg/m²)";
      faixaImcAtual = "25,0 a 29,9 kg/m²";
    } else if (bmiScore < 35.0) {
      weightCategory = "Obesidade Grau 1";
      bmiClassification = "Obesidade Grau I (30,0 – 34,9 kg/m²)";
      faixaImcAtual = "30,0 a 34,9 kg/m²";
    } else if (bmiScore < 40.0) {
      weightCategory = "Obesidade Grau 2";
      bmiClassification = "Obesidade Grau II (35,0 – 39,9 kg/m²)";
      faixaImcAtual = "35,0 a 39,9 kg/m²";
    } else {
      weightCategory = "Obesidade Grau 3";
      bmiClassification = "Obesidade Grau III (≥ 40,0 kg/m²)";
      faixaImcAtual = "Igual ou maior que 40,0 kg/m²";
    }

    categoriasPersonalizadas = [
      { id: "magreza", nome: "Abaixo do peso", faixa: "< 18,5 kg/m²", pesoIntervalo: `Menos de ${p185} kg`, ativo: bmiScore < 18.5 },
      { id: "normal", nome: "Peso normal (Normalidade)", faixa: "18,5 – 24,9 kg/m²", pesoIntervalo: `${p185} kg a ${p249} kg`, ativo: bmiScore >= 18.5 && bmiScore < 25.0 },
      { id: "sobrepeso", nome: "Sobrepeso", faixa: "25,0 – 29,9 kg/m²", pesoIntervalo: `${p250} kg a ${p299} kg`, ativo: bmiScore >= 25.0 && bmiScore < 30.0 },
      { id: "ob1", nome: "Obesidade Grau 1", faixa: "30,0 – 34,9 kg/m²", pesoIntervalo: `${p300} kg a ${p349} kg`, ativo: bmiScore >= 30.0 && bmiScore < 35.0 },
      { id: "ob2", nome: "Obesidade Grau 2", faixa: "35,0 – 39,9 kg/m²", pesoIntervalo: `${p350} kg a ${p399} kg`, ativo: bmiScore >= 35.0 && bmiScore < 40.0 },
      { id: "ob3", nome: "Obesidade Grau 3", faixa: "≥ 40,0 kg/m²", pesoIntervalo: `A partir de ${p400} kg`, ativo: bmiScore >= 40.0 },
    ];
  }

  const handleReset = () => {
    setPeso("");
    setAltura("");
    setSexo("");
    setCopiado(false);
  };

  const handleCopy = () => {
    if (!tudoValido) return;
    const texto = `Tabela IMC (${alturaNum} cm): IMC ${bmiScore.toFixed(1)} kg/m² | ${weightCategory} | Faixa Saudável: ${minHealthy.toFixed(1)} - ${maxHealthy.toFixed(1)} kg`;
    navigator.clipboard?.writeText(texto);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  return (
    <section className="tabela-imc-1" aria-label="Tabela de IMC e Classificação Completa: Índice de Massa Corporal Adulto">
      <div className="tabela-imc-2">
        <h1 className="tabela-imc-3">Tabela de IMC e Classificação Completa: Índice de Massa Corporal Adulto</h1>

        <div className="tabela-imc-4">
          <form onSubmit={(e) => e.preventDefault()} noValidate>
            <div className="tabela-imc-5">
              <div className="tabela-imc-6">
                <label htmlFor="tabela-imc-peso" className="tabela-imc-7">Peso (kg)</label>
                <input
                  id="tabela-imc-peso"
                  type="number"
                  inputMode="decimal"
                  step="0.1"
                  placeholder="Ex: 78"
                  value={peso}
                  onChange={(e) => setPeso(e.target.value)}
                  className="tabela-imc-8"
                  aria-describedby="tabela-imc-peso-err"
                />
                <p id="tabela-imc-peso-err" className="tabela-imc-9" aria-live="polite">
                  {!pesoValido ? "Por favor, complete o seu peso em kg." : ""}
                </p>
              </div>

              <div className="tabela-imc-6">
                <label htmlFor="tabela-imc-altura" className="tabela-imc-7">Altura (cm)</label>
                <input
                  id="tabela-imc-altura"
                  type="number"
                  inputMode="decimal"
                  step="0.5"
                  placeholder="Ex: 170"
                  value={altura}
                  onChange={(e) => setAltura(e.target.value)}
                  className="tabela-imc-8"
                  aria-describedby="tabela-imc-altura-err"
                />
                <p id="tabela-imc-altura-err" className="tabela-imc-9" aria-live="polite">
                  {!alturaValida ? "Por favor, complete a sua altura em cm." : ""}
                </p>
              </div>

              <div className="tabela-imc-6">
                <label htmlFor="tabela-imc-sexo" className="tabela-imc-7">Sexo</label>
                <select
                  id="tabela-imc-sexo"
                  value={sexo}
                  onChange={(e) => setSexo(e.target.value)}
                  className="tabela-imc-8"
                  aria-describedby="tabela-imc-sexo-err"
                >
                  <option value="">Selecione o sexo</option>
                  <option value="masculino">Masculino</option>
                  <option value="feminino">Feminino</option>
                </select>
                <p id="tabela-imc-sexo-err" className="tabela-imc-9" aria-live="polite">
                  {!sexoValido ? "Por favor, complete selecionando o sexo." : ""}
                </p>
              </div>
            </div>

            {(peso || altura || sexo) && (
              <div className="tabela-imc-10">
                <button type="button" onClick={handleReset} className="tabela-imc-11">
                  Limpar Campos
                </button>
              </div>
            )}
          </form>

          {tudoValido && (
            <div className="tabela-imc-12" role="region" aria-label="Tabela Personalizada de IMC">
              <div className="tabela-imc-13">
                <div>
                  <span className="tabela-imc-18">BMI Score (Seu Índice Atual)</span>
                  <div className="tabela-imc-14">{bmiScore.toFixed(1)} kg/m²</div>
                </div>
                <span className="tabela-imc-15">{weightCategory}</span>
              </div>

              <div className="tabela-imc-16">
                <div className="tabela-imc-17">
                  <span className="tabela-imc-18">Weight Category</span>
                  <span className="tabela-imc-19">{weightCategory}</span>
                </div>
                <div className="tabela-imc-17">
                  <span className="tabela-imc-18">BMI Classification</span>
                  <span className="tabela-imc-19">{bmiClassification}</span>
                </div>
                <div className="tabela-imc-17">
                  <span className="tabela-imc-18">Healthy Weight Range</span>
                  <span className="tabela-imc-19">{minHealthy.toFixed(1)} kg – {maxHealthy.toFixed(1)} kg</span>
                </div>
                <div className="tabela-imc-17">
                  <span className="tabela-imc-18">Faixa de IMC Atual</span>
                  <span className="tabela-imc-19">{faixaImcAtual}</span>
                </div>
              </div>

              <table className="tabela-imc-21">
                <caption>
                  Tabela de Classificação Personalizada para {alturaNum} cm ({sexo === "masculino" ? "Masculino" : "Feminino"})
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Classificação IMC</th>
                    <th scope="col">Faixa de IMC</th>
                    <th scope="col">Peso Correspondente à Categoria</th>
                  </tr>
                </thead>
                <tbody>
                  {categoriasPersonalizadas.map((cat) => (
                    <tr key={cat.id} className={cat.ativo ? "tabela-imc-22" : ""}>
                      <td>{cat.nome} {cat.ativo ? "(Sua faixa atual)" : ""}</td>
                      <td>{cat.faixa}</td>
                      <td>{cat.pesoIntervalo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="tabela-imc-34">
                <button type="button" onClick={handleCopy} className="tabela-imc-35">
                  Copiar Resultado
                </button>
                {copiado && <span className="tabela-imc-36" role="status">Copiado!</span>}
              </div>

              <p className="tabela-imc-20">
                <strong>Aviso Especial:</strong> A classificação geral do IMC destina-se apenas a adultos. Os resultados padrão não se aplicam a crianças ou mulheres grávidas.
              </p>
            </div>
          )}
        </div>

        <article className="tabela-imc-23">
          <p className="tabela-imc-24">
            A nossa ferramenta gratuita foi desenvolvida para quem procura <strong>imc tabela, tabela imc, tabela do imc, tabela para imc, tabela de imc</strong> de maneira instantânea, precisa e acessível em qualquer dispositivo. Com preenchimento automático imediato e interface limpa em português, você acompanha sua evolução corporal sem cadastros e com total privacidade no navegador.
          </p>
          <p className="tabela-imc-24">
            Ao utilizar este recurso educativo, os cálculos são processados em tempo real assim que todos os campos obrigatórios são preenchidos, apresentando indicadores completos de saúde, classificação detalhada e estimativas práticas para apoiar o diálogo com profissionais de nutrição e medicina preventiva.
          </p>

          <figure className="tabela-imc-25">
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
                Referência Educativa: Tabela de IMC e Classificação Completa: Índice de Massa Corporal Adulto
              </text>
              <text x="340" y="122" textAnchor="middle" fontSize="11" fill="#4b5563">
                Fórmula padrão: Peso (kg) ÷ Altura² (m²) • Avalie sempre com orientação clínica individualizada
              </text>
            </svg>
            <figcaption className="tabela-imc-26">
              Guia visual das faixas de referência utilizadas na avaliação antropométrica e acompanhamento nutricional.
            </figcaption>
          </figure>

          <h2 className="tabela-imc-27">Como Usar a Ferramenta: Imc tabela Passo a Passo</h2>
          <p className="tabela-imc-24">
            Para obter resultados confiáveis relacionados a <strong>tabela do imc adulto, tabela imc adulto, índice de massa corporal, indice de massa corporal, índice massa corporal, indice massa corporal, imc índice de massa corporal</strong>, basta informar os dados solicitados nos campos acima usando medidas recentes em quilogramas e centímetros. Nenhum valor padrão é inserido previamente para evitar leituras equivocadas, garantindo que cada cálculo reflita exclusivamente a sua realidade atual.
          </p>
          <p className="tabela-imc-24">
            Assim que o último campo obrigatório for completado, o painel de resultados exibe automaticamente o índice calculado, a faixa saudável estimada e a variação necessária para atingir o equilíbrio recomendado sem necessidade de clicar em botões adicionais.
          </p>

          <h2 className="tabela-imc-27">Principais Recursos e Precisão em Tabela imc</h2>
          <p className="tabela-imc-24">
            Nossa plataforma cobre de forma abrangente tópicos essenciais como <strong>indice de massa corporal imc, indice de massa corpórea, índice de massa corporal formula, fórmula índice de massa corporal, cálculo de índice corporal, classificação imc, faixa do imc</strong>, oferecendo feedback visual imediato, alertas de preenchimento claro em cada campo e métricas detalhadas que ajudam a compreender a relação entre estatura e massa corporal.
          </p>
          <p className="tabela-imc-24">
            Além do cálculo instantâneo, você pode copiar o resumo completo dos seus resultados com um toque ou reiniciar todos os campos rapidamente para realizar novas simulações para familiares ou acompanhamento periódico.
          </p>

          <h2 className="tabela-imc-27">Exemplos Práticos e Interpretação de Tabela do imc</h2>
          <p className="tabela-imc-24">
            Na prática clínica e educativa, compreender <strong>imc normalidade, imc sobrepeso, imc obesidade, obesidade grau 1, obesidade grau 2, obesidade grau 3, imc 28</strong> permite identificar tanto situações de déficit nutricional quanto cenários de excesso de peso que merecem atenção preventiva. Por exemplo, alterações moderadas na alimentação e na rotina de exercícios aeróbicos e de força costumam produzir melhorias consistentes ao longo das semanas.
          </p>
          <p className="tabela-imc-24">
            Contudo, lembre-se de que fórmulas baseadas apenas em peso e altura não distinguem massa muscular magra de tecido adiposo, nem substituem exames laboratoriais, bioimpedância ou avaliação médica individualizada.
          </p>

          <h2 className="tabela-imc-27">Boas Práticas de Saúde e Acompanhamento: Imc 40</h2>
          <p className="tabela-imc-24">
            Ao consultar regularmente indicadores como <strong>imc 29, imc 30, imc 34, imc 35, imc 40</strong>, mantenha o foco em hábitos sustentáveis: priorize alimentos in natura, hidratação adequada ao longo do dia, sono reparador e acompanhamento profissional periódico.
          </p>
          <p className="tabela-imc-24">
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
              <a href="/pt/calculadora-de-peso-ideal">Calculadora de Peso Ideal</a>
              `),
            }}
          />
        </div>

        <section className="tabela-imc-28" aria-label="Perguntas Frequentes">
          <h2 className="tabela-imc-29">Perguntas Frequentes (FAQ)</h2>
          {ptTabelaDeImcEClassificacaoFaqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="tabela-imc-30">
                <h3 className="tabela-imc-31">
                  <button
                    type="button"
                    className="tabela-imc-32"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.question}</span>
                    <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && <div className="tabela-imc-33">{item.answer}</div>}
              </div>
            );
          })}
        </section>
      </div>
    </section>
  );
}
