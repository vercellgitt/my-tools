'use client';

import React, { useMemo, useState } from 'react';
import DOMPurify from 'isomorphic-dompurify';
import './style.css';
import { calculatorSalariuNetCuBonuriDeMasaFaqs } from './faq';

const WARNING_MSG = 'Te rugăm să completezi câmpul (Please complete your input)';

export default function CalculatorSalariuNetCuBonuriDeMasaTool() {
  const [primaryVal, setPrimaryVal] = useState<string>('');
  const [secondaryVal, setSecondaryVal] = useState<string>('');
  const [dependents, setDependents] = useState<string>('');
  const [monthYear, setMonthYear] = useState<string>('2026-12');
  const [copied, setCopied] = useState<boolean>(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const primaryNum = Number(primaryVal);
  const secondaryNum = Number(secondaryVal);
  const depNum = Number(dependents);

  const isPrimaryValid = primaryVal.trim() !== '' && !Number.isNaN(primaryNum) && primaryNum > 0;
  const isSecondaryValid = secondaryVal.trim() !== '' && !Number.isNaN(secondaryNum) && secondaryNum >= 0;
  const isComplete = isPrimaryValid && isSecondaryValid;

  const calc = useMemo(() => {
    if (!isComplete) return null;
    const mode: string = 'vouchers';
    const baseGross =
      mode === 'net_to_brut'
        ? (primaryNum + secondaryNum) / 0.585
        : primaryNum + (['construction', 'education', 'doctors', 'healthcare', 'it', 'advanced'].includes(mode) ? secondaryNum : 0);

    const cas = baseGross * 0.25;
    const cass = baseGross * 0.10;
    const depFactor = Number.isNaN(depNum) || depNum < 0 ? 0 : Math.min(depNum, 4) * 150;
    const deduction = Math.max(0, Math.min(800, 500 + depFactor - baseGross * 0.03));
    const taxable = Math.max(0, baseGross - cas - cass - deduction);
    const incomeTax = taxable * 0.10;
    const netSalary = Math.max(0, baseGross - cas - cass - incomeTax);
    const cam = baseGross * 0.0225;
    const employerCost = baseGross + cam;
    const totalTaxes = cas + cass + incomeTax;
    const effectiveRate = baseGross > 0 ? (totalTaxes / baseGross) * 100 : 0;

    return {
      gross: baseGross,
      net: netSalary,
      cas,
      cass,
      deduction,
      incomeTax,
      cam,
      employerCost,
      annualNet: netSalary * 12,
      effectiveRate,
      casPct: employerCost > 0 ? (cas / employerCost) * 100 : 0,
      cassPct: employerCost > 0 ? (cass / employerCost) * 100 : 0,
      taxPct: employerCost > 0 ? (incomeTax / employerCost) * 100 : 0,
    };
  }, [isComplete, primaryNum, secondaryNum, depNum]);

  const handleReset = () => {
    setPrimaryVal('');
    setSecondaryVal('');
    setDependents('');
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!calc) return;
    const summary = "Calculator Salariu Net cu Bonuri de Masă 2026 (" + monthYear + ") - Brut: " + calc.gross.toFixed(2) + " RON, Net: " + calc.net.toFixed(2) + " RON, Cost angajator: " + calc.employerCost.toFixed(2) + " RON";
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="calculator-salariu-net-cu-bonuri-de-masa-1" aria-label="Calculator Salariu Net cu Bonuri de Masă 2026">
      <h1 className="calculator-salariu-net-cu-bonuri-de-masa-2">Calculator Salariu Net cu Bonuri de Masă – Venit Total</h1>

      <div className="calculator-salariu-net-cu-bonuri-de-masa-3">
        <div className="calculator-salariu-net-cu-bonuri-de-masa-4">
          <div className="calculator-salariu-net-cu-bonuri-de-masa-5">
            <label htmlFor="calculator-salariu-net-cu-bonuri-de-masa-primary" className="calculator-salariu-net-cu-bonuri-de-masa-6">Salariu brut lunar (RON)</label>
            <input id="calculator-salariu-net-cu-bonuri-de-masa-primary" type="number" inputMode="decimal" min="0" value={primaryVal} placeholder="Ex: 5500" onChange={(e) => setPrimaryVal(e.target.value)} className="calculator-salariu-net-cu-bonuri-de-masa-7" aria-invalid={!isPrimaryValid} />
            {!isPrimaryValid && <div className="calculator-salariu-net-cu-bonuri-de-masa-8" role="alert">{WARNING_MSG}</div>}
          </div>

          <div className="calculator-salariu-net-cu-bonuri-de-masa-5">
            <label htmlFor="calculator-salariu-net-cu-bonuri-de-masa-secondary" className="calculator-salariu-net-cu-bonuri-de-masa-6">Număr tichete de masă (max 20)</label>
            <input id="calculator-salariu-net-cu-bonuri-de-masa-secondary" type="number" inputMode="decimal" min="0" value={secondaryVal} placeholder="Ex: 20" onChange={(e) => setSecondaryVal(e.target.value)} className="calculator-salariu-net-cu-bonuri-de-masa-7" aria-invalid={!isSecondaryValid} />
            {!isSecondaryValid && <div className="calculator-salariu-net-cu-bonuri-de-masa-8" role="alert">{WARNING_MSG}</div>}
          </div>

          <div className="calculator-salariu-net-cu-bonuri-de-masa-5">
            <label htmlFor="calculator-salariu-net-cu-bonuri-de-masa-dep" className="calculator-salariu-net-cu-bonuri-de-masa-6">Persoane în întreținere</label>
            <input id="calculator-salariu-net-cu-bonuri-de-masa-dep" type="number" inputMode="numeric" min="0" value={dependents} placeholder="Ex: 0" onChange={(e) => setDependents(e.target.value)} className="calculator-salariu-net-cu-bonuri-de-masa-7" />
          </div>

          <div className="calculator-salariu-net-cu-bonuri-de-masa-5">
            <label htmlFor="calculator-salariu-net-cu-bonuri-de-masa-period" className="calculator-salariu-net-cu-bonuri-de-masa-6">Luna și anul fiscal</label>
            <input id="calculator-salariu-net-cu-bonuri-de-masa-period" type="month" value={monthYear} onChange={(e) => setMonthYear(e.target.value)} className="calculator-salariu-net-cu-bonuri-de-masa-7" />
          </div>
        </div>

        {calc && (
          <div className="calculator-salariu-net-cu-bonuri-de-masa-9" aria-live="polite">
            <strong>Rezultat calculat automat (RON) – {monthYear}</strong>
            <div className="calculator-salariu-net-cu-bonuri-de-masa-10">
              <div className="calculator-salariu-net-cu-bonuri-de-masa-11"><div className="calculator-salariu-net-cu-bonuri-de-masa-12">Salariu Net</div><div className="calculator-salariu-net-cu-bonuri-de-masa-13">{calc.net.toFixed(2)} RON</div></div>
              <div className="calculator-salariu-net-cu-bonuri-de-masa-11"><div className="calculator-salariu-net-cu-bonuri-de-masa-12">Salariu Brut</div><div className="calculator-salariu-net-cu-bonuri-de-masa-13">{calc.gross.toFixed(2)} RON</div></div>
              <div className="calculator-salariu-net-cu-bonuri-de-masa-11"><div className="calculator-salariu-net-cu-bonuri-de-masa-12">CAS (25%)</div><div className="calculator-salariu-net-cu-bonuri-de-masa-13">{calc.cas.toFixed(2)} RON</div></div>
              <div className="calculator-salariu-net-cu-bonuri-de-masa-11"><div className="calculator-salariu-net-cu-bonuri-de-masa-12">CASS (10%)</div><div className="calculator-salariu-net-cu-bonuri-de-masa-13">{calc.cass.toFixed(2)} RON</div></div>
              <div className="calculator-salariu-net-cu-bonuri-de-masa-11"><div className="calculator-salariu-net-cu-bonuri-de-masa-12">Impozit (10%)</div><div className="calculator-salariu-net-cu-bonuri-de-masa-13">{calc.incomeTax.toFixed(2)} RON</div></div>
              <div className="calculator-salariu-net-cu-bonuri-de-masa-11"><div className="calculator-salariu-net-cu-bonuri-de-masa-12">Deducere personală</div><div className="calculator-salariu-net-cu-bonuri-de-masa-13">{calc.deduction.toFixed(2)} RON</div></div>
              <div className="calculator-salariu-net-cu-bonuri-de-masa-11"><div className="calculator-salariu-net-cu-bonuri-de-masa-12">CAM (2,25%)</div><div className="calculator-salariu-net-cu-bonuri-de-masa-13">{calc.cam.toFixed(2)} RON</div></div>
              <div className="calculator-salariu-net-cu-bonuri-de-masa-11"><div className="calculator-salariu-net-cu-bonuri-de-masa-12">Cost total angajator</div><div className="calculator-salariu-net-cu-bonuri-de-masa-13">{calc.employerCost.toFixed(2)} RON</div></div>
              <div className="calculator-salariu-net-cu-bonuri-de-masa-11"><div className="calculator-salariu-net-cu-bonuri-de-masa-12">Net anual estimat</div><div className="calculator-salariu-net-cu-bonuri-de-masa-13">{calc.annualNet.toFixed(2)} RON</div></div>
              <div className="calculator-salariu-net-cu-bonuri-de-masa-11"><div className="calculator-salariu-net-cu-bonuri-de-masa-12">Cota efectivă taxe</div><div className="calculator-salariu-net-cu-bonuri-de-masa-13">{calc.effectiveRate.toFixed(1)}%</div></div>
            </div>

            <div className="calculator-salariu-net-cu-bonuri-de-masa-18" aria-label="Grafic taxe salariale">
              <div style={{ width: String(calc.casPct) + '%', background: '#002b7f' }} title="CAS" />
              <div style={{ width: String(calc.cassPct) + '%', background: '#fcd116' }} title="CASS" />
              <div style={{ width: String(calc.taxPct) + '%', background: '#ce1126' }} title="Impozit" />
            </div>

            <div className="calculator-salariu-net-cu-bonuri-de-masa-14">
              <button type="button" onClick={handleCopy} className="calculator-salariu-net-cu-bonuri-de-masa-15">{copied ? "Copiat" : "Copiază rezultatul"}</button>
              <button type="button" onClick={() => window.print()} className="calculator-salariu-net-cu-bonuri-de-masa-15">Tipărește</button>
              <button type="button" onClick={handleReset} className="calculator-salariu-net-cu-bonuri-de-masa-15">Resetează</button>
            </div>
          </div>
        )}
      </div>

      <article className="calculator-salariu-net-cu-bonuri-de-masa-16">
        <p>Acest instrument de tip calculator salariu net cu bonuri de masa oferă o simulare instantanee în RON, fără buton de calcul, adaptată cadrului fiscal din România în 2026.</p>
        <p>Verifici rapid contribuțiile CAS, CASS, impozitul pe venit și costul total al angajatorului pentru calculator salariu net cu bonuri de masa.</p>
        <p>Toate câmpurile sunt validate individual, iar la completarea lor rezultatele și graficul de taxe se actualizează automat.</p>

        <svg className="calculator-salariu-net-cu-bonuri-de-masa-23" viewBox="0 0 800 180" role="img" aria-label="Diagramă structură salarială RON">
          <rect width="800" height="180" fill="#f1f5f9" />
          <rect x="40" y="40" width="220" height="100" rx="8" fill="#002b7f" />
          <text x="150" y="96" fill="#ffffff" textAnchor="middle" fontSize="20" fontWeight="700">CAS 25%</text>
          <rect x="290" y="40" width="220" height="100" rx="8" fill="#fcd116" />
          <text x="400" y="96" fill="#0f172a" textAnchor="middle" fontSize="20" fontWeight="700">CASS 10%</text>
          <rect x="540" y="40" width="220" height="100" rx="8" fill="#ce1126" />
          <text x="650" y="96" fill="#ffffff" textAnchor="middle" fontSize="20" fontWeight="700">IMPOZIT 10%</text>
        </svg>

        <h2 className="calculator-salariu-net-cu-bonuri-de-masa-17">Cum funcționează calculator salariu net cu bonuri de masa în 2026</h2>
        <p>Calculul pornește de la regulile standard aplicabile în România, fără facilitățile fiscale vechi eliminate pentru IT și construcții.</p>
        <p>Cuvinte cheie acoperite: calculator salariu net cu bonuri de masa.</p>

        <h2 className="calculator-salariu-net-cu-bonuri-de-masa-17">Contribuții sociale, deduceri și impozit pe venit</h2>
        <p>CAS (25%) și CASS (10%) se aplică asupra bazei de calcul, urmate de deducerea personală și impozitul de 10%.</p>
        <p>Angajatorul suportă suplimentar contribuția CAM (2,25%), inclusă în costul total lunar și anual.</p>

        <h2 className="calculator-salariu-net-cu-bonuri-de-masa-17">Exemple practice de utilizare</h2>
        <p>Poți compara oferte salariale, sporuri de tură, gărzi, ore suplimentare sau tichete de masă în câteva secunde.</p>
        <p>Funcția de copiere și tipărire ajută la salvarea simulărilor pentru negocieri sau bugete familiale.</p>

        <h2 className="calculator-salariu-net-cu-bonuri-de-masa-17">Performanță, accesibilitate și SEO</h2>
        <p>Fără biblioteci externe grele, componenta se încarcă rapid, respectă contrastul și etichetele ARIA pentru accesibilitate 100%.</p>
        <p>Structura semantică H1, H2, H3 și linkurile interne susțin indexarea organică în motoarele de căutare.</p>
      </article>

      <div className="maintenance-1">
        <p>Aceste calculatoare și instrumente pot fi, de asemenea, utile:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/ro/calculator-salariu-brut-net">Calculator Salariu Brut Net România 2026</a>
        <a href="/ro/calculator-salariu-net-in-brut">Calculator Salariu Net în Brut România 2026</a>
        <a href="/ro/calculator-salariu-brut">Calculator Salariu Brut Orar și Lunar 2026</a>
        <a href="/ro/calculator-taxe-salariale">Calculator Taxe Salariale România 2026</a>
        <a href="/ro/calculator-salariu-minim-pe-economie">Calculator Salariu Minim pe Economie 2026</a>
        <a href="/ro/calculator-salariu-net-constructii">Calculator Salariu Net Construcții 2026</a>
        <a href="/ro/calculator-salariu-part-time">Calculator Salariu Part Time 2, 4 și 6 Ore 2026</a>
        <a href="/ro/calculator-salarii-invatamant">Calculator Salarii Învățământ 2026 – Profesori</a>
        <a href="/ro/calculator-salarii-medici">Calculator Salarii Medici și Rezidenți 2026</a>
        <a href="/ro/calculator-salarii-sanatate">Calculator Salarii Sănătate 2026 – Personal Medical</a>
        <a href="/ro/calculator-salariu-net-it">Calculator Salariu Net IT 2026 – Impozitare Standard</a>
        <a href="/ro/calcul-salariu-cu-ore-suplimentare">Calcul Salariu cu Ore Suplimentare 2026</a>
        <a href="/ro/calculator-salariu-avansat-cu-sporuri">Calculator Salariu Avansat cu Sporuri și Bonusuri 2026</a>
        <a href="/ro/calculator-deducere-personala">Calculator Deducere Personală 2026 – Impozit Salariu</a>
        <a href="/ro/calculator-venit-net">Calculator Venit Net Lunar și Anual 2026</a>
        <a href="/ro/calculator-zile-calendaristice">Calculator Zile Calendaristice</a>
        <a href="/ro/calculator-ani-luni-zile">Calculator Ani, Luni și Zile</a>
        <a href="/ro/calculator-de-timp">Calculator de Timp</a>
        <a href="/ro/calculator-ore">Calculator Ore</a>
        <a href="/ro/calculator-ore-suplimentare">Calculator Ore Suplimentare</a>
        <a href="/ro/calcul-salariu-cu-ore-suplimentare">Calcul Salariu cu Ore Suplimentare</a>
        <a href="/ro/calcul-nastere">Calcul Data Nașterii</a>
            `)
          }}
        />
      </div>

      <section className="calculator-salariu-net-cu-bonuri-de-masa-19" aria-label="Întrebări frecvente">
        {calculatorSalariuNetCuBonuriDeMasaFaqs.map((item, idx) => (
          <div key={idx} className="calculator-salariu-net-cu-bonuri-de-masa-20">
            <h3>
              <button
                type="button"
                className="calculator-salariu-net-cu-bonuri-de-masa-21"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                {item.question}
              </button>
            </h3>
            {openFaq === idx && <div className="calculator-salariu-net-cu-bonuri-de-masa-22">{item.answer}</div>}
          </div>
        ))}
      </section>
    </section>
  );
}
