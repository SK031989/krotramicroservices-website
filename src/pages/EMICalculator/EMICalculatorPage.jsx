import { Fragment, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import heroImage from '../../assets/hero/emi-calculator-mockup-hero.webp';
import enquiryImage from '../../assets/hero/emi-calculator-mockup-enquiry.webp';
import '../../styles/emi-calculator-page.css';

const defaults = { amount: 100000, rate: 18, weeks: 52 };
const highlights = [
  ['bi-calculator', 'Easy to Use'],
  ['bi-layers', 'Instant Calculation'],
  ['bi-shield-check', 'Plan Your Repayment'],
];
const benefits = [
  ['bi-shield-check', 'Transparent Calculation', 'Know your exact repayment before you apply.'],
  ['bi-lightning-charge', 'Flexible Tenure', 'Choose a tenure that fits your needs.'],
  ['bi-database', 'Weekly Repayment', 'Small, manageable weekly instalments.'],
  ['bi-hand-thumbs-up', 'Plan with Confidence', 'Make better financial decisions.'],
];
const columns = ['Week', 'Due Date', 'Weekly EMI (₹)', 'Principal (₹)', 'Interest (₹)', 'Outstanding Balance (₹)'];
const formatNumber = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format;
const formatDate = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format;
const formatRupees = (value) => `₹ ${formatNumber(value)}`;
const formatWeeks = (value) => `${value} Weeks`;
const formatRate = (value) => `${value}%`;

function calculateWeeklyPayment(amount, weeks, annualRate) {
  const weeklyRate = annualRate / 5200;
  if (weeklyRate === 0) return amount / weeks;
  const factor = (1 + weeklyRate) ** weeks;
  return (amount * weeklyRate * factor) / (factor - 1);
}

function buildSchedule(amount, weeks, annualRate, weeklyPayment, firstDueDate) {
  const weeklyRate = annualRate / 5200;
  const dueDate = new Date(firstDueDate);
  let balance = amount;
  return Array.from({ length: weeks }, (_, index) => {
    const interest = balance * weeklyRate;
    const principal = index === weeks - 1 ? balance : Math.min(balance, weeklyPayment - interest);
    balance -= principal;
    const row = { week: index + 1, due: formatDate(dueDate), payment: principal + interest, principal, interest, balance };
    dueDate.setDate(dueDate.getDate() + 7);
    return row;
  });
}

export default function EMICalculatorPage() {
  const [amount, setAmount] = useState(defaults.amount);
  const [rate, setRate] = useState(defaults.rate);
  const [weeks, setWeeks] = useState(defaults.weeks);
  const [firstDueDate] = useState(() => new Date());
  const summary = useRef(null);

  const weeklyPayment = calculateWeeklyPayment(amount, weeks, rate);
  const totalRepayment = weeklyPayment * weeks;
  const schedule = useMemo(
    () => buildSchedule(amount, weeks, rate, weeklyPayment, firstDueDate),
    [amount, weeks, rate, weeklyPayment, firstDueDate],
  );
  const summaryRows = [
    ['bi-coin', 'Loan Amount', formatRupees(amount)],
    ['bi-percent', 'Interest Rate (Per Annum)', formatRate(rate.toFixed(2))],
    ['bi-calendar3', 'Loan Tenure', formatWeeks(weeks)],
    ['bi-calendar-week', 'Repayment Frequency', 'Weekly'],
    ['bi-database', 'Total Interest (Approx.)', formatRupees(totalRepayment - amount)],
    ['bi-wallet2', 'Total Repayment (Approx.)', formatRupees(totalRepayment)],
  ];

  function resetCalculator() {
    setAmount(defaults.amount);
    setRate(defaults.rate);
    setWeeks(defaults.weeks);
  }

  function downloadCsv() {
    const rows = [columns.join(','), ...schedule.map(({ week, due, payment, principal, interest, balance }) =>
      [week, due, Math.round(payment), Math.round(principal), Math.round(interest), Math.round(balance)].join(','))];
    const blob = new Blob(['\uFEFF', rows.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'krotra-weekly-repayment-schedule.csv';
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <main className="emi-page">
      <section className="emi-hero responsive-banner-hero" aria-labelledby="emi-page-title">
        <img decoding="async" className="emi-hero-art" src={heroImage} alt="Weekly EMI calculator on a phone beside stacks of coins" fetchPriority="high" />
        <div className="container">
          <div className="emi-hero-copy">
            <span className="emi-pill">Loan Calculator</span>
            <h1 id="emi-page-title">Weekly <span>EMI Calculator</span></h1>
            <p>Plan your loan easily with our simple and transparent weekly repayment calculator.</p>
            <ul className="emi-hero-points">
              {highlights.map(([icon, label]) => <li key={label}><Icon name={icon} />{label}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="emi-section" aria-label="Weekly EMI calculator">
        <div className="container">
          <div className="emi-panels">
            <form className="emi-calc-card" onSubmit={(event) => { event.preventDefault(); summary.current.focus(); }}>
              <h2 className="emi-card-heading"><span><Icon name="bi-calculator" /> Calculate Your EMI</span></h2>
              <div className="emi-form-body">
                <Slider id="emi-amount" icon="bi-cash-coin" label="Loan Amount" min={10000} max={1000000} step={5000} value={amount} format={formatRupees} onChange={setAmount} />
                <Slider id="emi-rate" icon="bi-percent" label="Interest Rate (Per Annum)" min={8} max={36} step={0.5} value={rate} format={formatRate} display={formatRate(rate.toFixed(2))} onChange={setRate} />
                <Slider id="emi-tenure" icon="bi-calendar3" label="Loan Tenure" min={4} max={156} step={1} value={weeks} format={formatWeeks} maxLabel="156 Weeks (3 Years)" onChange={setWeeks} />
                <label className="emi-select-field">
                  <span><Icon name="bi-calendar-week" /> Repayment Frequency</span>
                  <select defaultValue="weekly"><option value="weekly">Weekly (Every 7 Days)</option></select>
                </label>
                <div className="emi-form-actions">
                  <button className="emi-button emi-button-primary" type="submit"><Icon name="bi-calculator" /> Calculate EMI</button>
                  <button className="emi-button emi-button-outline" type="button" onClick={resetCalculator}><Icon name="bi-arrow-clockwise" /> Reset</button>
                </div>
              </div>
            </form>

            <aside className="emi-summary-card" tabIndex={-1} ref={summary} aria-labelledby="emi-summary-title">
              <div className="emi-summary-heading">
                <Icon name="bi-check-lg" />
                <div><h2 id="emi-summary-title">Your Loan Summary</h2><p>Based on the details you've entered</p></div>
              </div>
              <div className="emi-summary-total" aria-live="polite">
                <Icon name="bi-calendar-week" /><span>Weekly EMI (Repayment)</span><strong>{formatRupees(weeklyPayment)}</strong>
              </div>
              <dl>
                {summaryRows.map(([icon, label, value]) => (
                  <div key={label}><dt><Icon name={icon} />{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section className="emi-section emi-schedule-section" aria-labelledby="emi-schedule-title">
        <div className="container">
          <div className="emi-schedule-card">
            <div className="emi-card-heading emi-schedule-heading">
              <div><Icon name="bi-calendar-week" /><div><h2 id="emi-schedule-title"><span>Repayment Schedule (Weekly)</span></h2><p>A week-wise break-up of your loan repayment.</p></div></div>
              <div className="emi-export-actions">
                <button className="emi-button emi-button-bright" type="button" onClick={() => window.print()}><Icon name="bi-download" /> Download Schedule (PDF)</button>
                <button className="emi-button emi-button-csv" type="button" onClick={downloadCsv} aria-label="Download schedule as CSV">CSV</button>
              </div>
            </div>
            <div className="emi-table-wrap" role="region" aria-label="Weekly repayments" tabIndex={0}>
              <table>
                <thead><tr>{columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
                <tbody>
                  {schedule.map(({ week, due, payment, principal, interest, balance }) => (
                    <Fragment key={week}>
                      {weeks > 7 && week === weeks && <tr className="emi-ellipsis"><td colSpan={columns.length}>&hellip;</td></tr>}
                      <tr className={week === weeks ? 'emi-last-row' : weeks > 7 && week > 5 ? 'emi-print-row' : undefined}>
                        <th scope="row">{week}</th><td>{due}</td><td>{formatNumber(payment)}</td><td>{formatNumber(principal)}</td><td>{formatNumber(interest)}</td><td>{formatNumber(balance)}</td>
                      </tr>
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="emi-section" aria-label="Calculator benefits">
        <div className="container">
          <ul className="emi-benefits">
            {benefits.map(([icon, title, copy]) => (
              <li key={title}><Icon name={icon} /><div><h3>{title}</h3><p>{copy}</p></div></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="emi-section emi-enquiry-section" aria-labelledby="emi-enquiry-title">
        <div className="container">
          <div className="emi-enquiry">
            <img decoding="async" src={enquiryImage} alt="" loading="lazy" />
            <div>
              <h2 id="emi-enquiry-title"><span>Ready to Apply for a Loan?</span></h2>
              <p>Get started with a simple enquiry and our team will guide you through the next steps.</p>
            </div>
            <Link className="emi-button emi-button-bright" to="/contact">Loan Enquiry <Icon name="bi-arrow-right" /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function Slider({ id, icon, label, min, max, step, value, format, display = format(value), maxLabel = format(max), onChange }) {
  return (
    <div className="emi-field">
      <Icon name={icon} />
      <div>
        <div className="emi-field-heading"><label htmlFor={id}>{label}</label><output htmlFor={id}>{display}</output></div>
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-valuetext={display}
          style={{ '--emi-progress': `${(value - min) / (max - min) * 100}%` }}
          onChange={(event) => onChange(Number(event.target.value))}
        />
        <div className="emi-limits"><span>{format(min)}</span><span>{maxLabel}</span></div>
      </div>
    </div>
  );
}

function Icon({ name }) {
  return <i className={`bi ${name}`} aria-hidden="true" />;
}
