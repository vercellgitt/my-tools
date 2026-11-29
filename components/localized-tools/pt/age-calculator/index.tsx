"use client";

import { useEffect, useMemo, useState } from "react";
import "./style.css";
import { ptAgeCalculatorFaqs } from "./faq";

const UI = {"subtitle": "Descubra sua idade exata pela data de nascimento", "birth": "Data de nascimento", "calc": "Data do cálculo", "calculate": "Calcular idade", "reset": "Limpar", "print": "Imprimir resultado", "result": "Sua idade exata", "years": "Anos", "months": "Meses", "days": "Dias", "totals": "Tempo total", "weeks": "Semanas", "hours": "Horas", "minutes": "Minutos", "seconds": "Segundos", "details": "Detalhes do nascimento", "weekday": "Dia da semana", "zodiac": "Signo", "birthyear": "Ano de nascimento", "leap": "Ano bissexto", "century": "Século", "daysbirth": "Dias no ano de nascimento", "daysyear": "Dias decorridos neste ano", "birthday": "Próximo aniversário", "remaining": "Tempo restante", "progress": "Progresso do ciclo anual", "faq": "Perguntas frequentes", "intro": "Informe sua data de nascimento e a data do cálculo para descobrir sua idade em anos, meses, dias e tempo total.", "error": "Informe datas válidas. A data do cálculo não pode ser anterior à data de nascimento.", "yes": "Sim", "no": "Não", "disclaimer": "Esta calculadora é apenas informativa. Os resultados são baseados em datas e cálculos de calendário.", "month": "meses", "day": "dias", "hour": "horas", "minute": "minutos", "second": "segundos"};
const MONTHS = ["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
const WEEKDAYS = ["domingo","segunda-feira","terça-feira","quarta-feira","quinta-feira","sexta-feira","sábado"];
const ZODIAC = ["Capricórnio","Aquário","Peixes","Áries","Touro","Gêmeos","Câncer","Leão","Virgem","Libra","Escorpião","Sagitário"];

function localDateString(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function parseDate(value: string) {
  if (!value) return null;
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d ? date : null;
}
function daysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}
function addYearsClamped(date: Date, years: number) {
  const year = date.getFullYear() + years;
  return new Date(year, date.getMonth(), Math.min(date.getDate(), daysInMonth(year, date.getMonth())));
}
function addMonthsClamped(date: Date, months: number) {
  const total = date.getFullYear() * 12 + date.getMonth() + months;
  const year = Math.floor(total / 12);
  const month = total % 12;
  return new Date(year, month, Math.min(date.getDate(), daysInMonth(year, month)));
}
function exactAge(birth: Date, target: Date) {
  let years = target.getFullYear() - birth.getFullYear();
  let cursor = addYearsClamped(birth, years);
  if (cursor > target) {
    years--;
    cursor = addYearsClamped(birth, years);
  }
  let months = target.getMonth() - birth.getMonth();
  if (months < 0) months += 12;
  cursor = addMonthsClamped(birth, years * 12 + months);
  if (cursor > target) {
    months--;
    cursor = addMonthsClamped(birth, years * 12 + months);
  }
  const days = Math.floor((target.getTime() - cursor.getTime()) / 86400000);
  return { years, months, days };
}
function zodiac(day: number, month: number) {
  const value = month * 100 + day;
  if (value >= 1222 || value < 120) return ZODIAC[0];
  const boundaries = [219, 321, 420, 521, 621, 723, 823, 923, 1023, 1122, 1222];
  const index = boundaries.findIndex((boundary) => value < boundary) + 1;
  return ZODIAC[index];
}
function fmt(value: number) {
  return new Intl.NumberFormat("pt-BR").format(value);
}
function dateLabel(date: Date) {
  return new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric" }).format(date);
}

export default function PortugueseAgeCalculator() {
  const today = localDateString(new Date());
  const [birthValue, setBirthValue] = useState("");
  const [calcValue, setCalcValue] = useState(today);
  const [now, setNow] = useState(new Date());
  const [error, setError] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const result = useMemo(() => {
    const birth = parseDate(birthValue);
    const selected = parseDate(calcValue);
    if (!birth || !selected || selected < birth) return null;
    const live = calcValue === localDateString(now);
    const target = live ? now : new Date(selected.getFullYear(), selected.getMonth(), selected.getDate());
    const age = exactAge(birth, target);
    const diff = Math.max(0, target.getTime() - birth.getTime());
    const totalSeconds = Math.floor(diff / 1000);
    const totalDays = Math.floor(diff / 86400000);
    const nextYear = target.getFullYear() + (new Date(target.getFullYear(), birth.getMonth(), Math.min(birth.getDate(), daysInMonth(target.getFullYear(), birth.getMonth()))).getTime() <= target.getTime() ? 1 : 0);
    const nextBirthday = new Date(nextYear, birth.getMonth(), Math.min(birth.getDate(), daysInMonth(nextYear, birth.getMonth())));
    const birthdayDiff = Math.max(0, nextBirthday.getTime() - target.getTime());
    const birthYearDays = (new Date(birth.getFullYear() + 1, 0, 1).getTime() - new Date(birth.getFullYear(), 0, 1).getTime()) / 86400000;
    const yearStart = new Date(target.getFullYear(), 0, 1);
    const thisYearsBirthday = new Date(target.getFullYear(), birth.getMonth(), Math.min(birth.getDate(), daysInMonth(target.getFullYear(), birth.getMonth())));
    const previousBirthday = thisYearsBirthday <= target ? thisYearsBirthday : new Date(target.getFullYear() - 1, birth.getMonth(), Math.min(birth.getDate(), daysInMonth(target.getFullYear() - 1, birth.getMonth())));
    const followingBirthday = thisYearsBirthday <= target ? new Date(target.getFullYear() + 1, birth.getMonth(), Math.min(birth.getDate(), daysInMonth(target.getFullYear() + 1, birth.getMonth()))) : thisYearsBirthday;
    const yearProgress = Math.min(100, Math.max(0, ((target.getTime() - previousBirthday.getTime()) / Math.max(1, followingBirthday.getTime() - previousBirthday.getTime())) * 100));
    return {
      age, totalDays, totalWeeks: Math.floor(totalDays / 7), totalHours: Math.floor(totalSeconds / 3600),
      totalMinutes: Math.floor(totalSeconds / 60), totalSeconds,
      weekday: WEEKDAYS[birth.getDay()], zodiac: zodiac(birth.getDate(), birth.getMonth() + 1),
      birthYear: birth.getFullYear(), leap: birthYearDays === 366, century: Math.ceil(birth.getFullYear() / 100),
      birthYearDays, daysThisYear: Math.floor((new Date(target.getFullYear(), target.getMonth(), target.getDate()).getTime() - yearStart.getTime()) / 86400000) + 1,
      nextBirthday, birthdayDiff, yearProgress,
      birthdayParts: {
        days: Math.floor(birthdayDiff / 86400000),
        hours: Math.floor((birthdayDiff % 86400000) / 3600000),
        minutes: Math.floor((birthdayDiff % 3600000) / 60000),
        seconds: Math.floor((birthdayDiff % 60000) / 1000),
      },
      birth, target,
    };
  }, [birthValue, calcValue, now]);

  function calculate() {
    const birth = parseDate(birthValue);
    const target = parseDate(calcValue);
    if (!birth || !target || target < birth) { setError(UI.error); return; }
    setError("");
  }
  function reset() {
    setBirthValue("");
    setCalcValue(localDateString(new Date()));
    setError("");
    setOpenFaq(null);
  }

  return (
    <div className="calculator-agee-wrap">
      <div className="calculator-agee-container">
        <header className="calculator-agee-header">
          <span className="calculator-agee-kicker">AGE CALCULATOR</span>
          <h1>Calculadora de Idade</h1>
          <p>{UI.subtitle}</p>
        </header>

        <section className="calculator-agee-card calculator-agee-input-card">
          <div className="calculator-agee-intro">{UI.intro}</div>
          <div className="calculator-agee-input-grid">
            <label className="calculator-agee-field">
              <span>{UI.birth}</span>
              <input type="date" value={birthValue} max={today} onChange={(e) => { setBirthValue(e.target.value); setError(""); }} />
            </label>
            <label className="calculator-agee-field">
              <span>{UI.calc}</span>
              <input type="date" value={calcValue} max={today} onChange={(e) => { setCalcValue(e.target.value); setError(""); }} />
            </label>
          </div>
          {error && <p className="calculator-agee-error" role="alert">{error}</p>}
          <div className="calculator-agee-actions">
            <button type="button" className="calculator-agee-primary" onClick={calculate}>{UI.calculate}</button>
            <button type="button" className="calculator-agee-secondary" onClick={reset}>{UI.reset}</button>
            <button type="button" className="calculator-agee-print" onClick={() => window.print()} disabled={!result}>{UI.print}</button>
          </div>
        </section>

        {result && <>
          <section className="calculator-agee-card calculator-agee-results">
            <div className="calculator-agee-section-heading"><div><span className="calculator-agee-kicker">{UI.result}</span><h2>{result.age.years} {UI.years}, {result.age.months} {UI.months}, {result.age.days} {UI.days}</h2></div><span className="calculator-agee-live">{calcValue === localDateString(now) ? "● LIVE" : "●"}</span></div>
            <div className="calculator-agee-age-grid">
              <div><strong>{fmt(result.age.years)}</strong><span>{UI.years}</span></div>
              <div><strong>{fmt(result.age.months)}</strong><span>{UI.months}</span></div>
              <div><strong>{fmt(result.age.days)}</strong><span>{UI.days}</span></div>
            </div>
            <h3>{UI.totals}</h3>
            <div className="calculator-agee-stat-grid">
              <div><span>{UI.months}</span><strong>{fmt(result.age.years * 12 + result.age.months)}</strong></div>
              <div><span>{UI.weeks}</span><strong>{fmt(result.totalWeeks)}</strong></div>
              <div><span>{UI.days}</span><strong>{fmt(result.totalDays)}</strong></div>
              <div><span>{UI.hours}</span><strong>{fmt(result.totalHours)}</strong></div>
              <div><span>{UI.minutes}</span><strong>{fmt(result.totalMinutes)}</strong></div>
              <div><span>{UI.seconds}</span><strong>{fmt(result.totalSeconds)}</strong></div>
            </div>
          </section>

          <section className="calculator-agee-card">
            <h2>{UI.details}</h2>
            <div className="calculator-agee-detail-grid">
              <div><span>{UI.weekday}</span><strong>{result.weekday}</strong></div>
              <div><span>{UI.zodiac}</span><strong>{result.zodiac}</strong></div>
              <div><span>{UI.birthyear}</span><strong>{fmt(result.birthYear)}</strong></div>
              <div><span>{UI.leap}</span><strong>{result.leap ? UI.yes : UI.no}</strong></div>
              <div><span>{UI.century}</span><strong>{fmt(result.century)}</strong></div>
              <div><span>{UI.daysbirth}</span><strong>{fmt(result.birthYearDays)}</strong></div>
              <div><span>{UI.daysyear}</span><strong>{fmt(result.daysThisYear)}</strong></div>
            </div>
          </section>

          <section className="calculator-agee-card calculator-agee-birthday">
            <h2>{UI.birthday}</h2>
            <p>{dateLabel(result.nextBirthday)}</p>
            <div className="calculator-agee-countdown">
              <div><strong>{fmt(result.birthdayParts.days)}</strong><span>{UI.day}</span></div>
              <div><strong>{fmt(result.birthdayParts.hours)}</strong><span>{UI.hour}</span></div>
              <div><strong>{fmt(result.birthdayParts.minutes)}</strong><span>{UI.minute}</span></div>
              <div><strong>{fmt(result.birthdayParts.seconds)}</strong><span>{UI.second}</span></div>
            </div>
            <div className="calculator-agee-progress"><div style={{ width: `${result.yearProgress}%` }} /></div>
            <small>{UI.progress}: {result.yearProgress.toFixed(1)}%</small>
          </section>
        </>}

        <section className="calculator-agee-card calculator-agee-faq">
          <h2>{UI.faq}</h2>
          {ptAgeCalculatorFaqs.map((item, index) => (
            <div className="calculator-agee-faq-item" key={item.question}>
              <button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                <span>{item.question}</span><b>{openFaq === index ? "−" : "+"}</b>
              </button>
              {openFaq === index && <p>{item.answer}</p>}
            </div>
          ))}
        </section>
        <p className="calculator-agee-disclaimer">{UI.disclaimer}</p>
      </div>
    </div>
  );
}
