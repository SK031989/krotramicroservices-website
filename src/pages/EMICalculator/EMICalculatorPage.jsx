import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import calculatorImage from '../../assets/home/hero-man.jpg';
import '../../styles/emi-calculator-page.css';

const formatRupees = (value) => `₹${Math.round(value).toLocaleString('en-IN')}`;

function calculateWeeklyPayment(amount, weeks, annualRate) {
  const weeklyRate = annualRate / 5200;
  if (weeklyRate === 0) return amount / weeks;
  const factor = (1 + weeklyRate) ** weeks;
  return (amount * weeklyRate * factor) / (factor - 1);
}

function buildSchedule(amount, weeks, annualRate, weeklyPayment) {
  const weeklyRate = annualRate / 5200;
  let balance = amount;
  return Array.from({ length: weeks }, (_, index) => {
    const interest = balance * weeklyRate;
    const principal = Math.max(0, Math.min(balance, weeklyPayment - interest));
    balance = Math.max(0, balance - principal);
    return { week: index + 1, due: `${String(7 + index * 7).padStart(2, '0')} Dec 2026`, payment: weeklyPayment, principal, interest, balance };
  });
}

export default function EMICalculatorPage() {
  const [amount, setAmount] = useState(100000);
  const [rate, setRate] = useState(18);
  const [weeks, setWeeks] = useState(52);
  const [frequency, setFrequency] = useState('Weekly (Every 7 Days)');

  const weeklyPayment = useMemo(() => calculateWeeklyPayment(amount, weeks, rate), [amount, weeks, rate]);
  const totalRepayment = weeklyPayment * weeks;
  const totalInterest = Math.max(0, totalRepayment - amount);
  const schedule = useMemo(() => buildSchedule(amount, weeks, rate, weeklyPayment), [amount, weeks, rate, weeklyPayment]);
  const visibleSchedule = weeks > 6 ? [...schedule.slice(0, 4), null, schedule[weeks - 1]] : schedule;

  function resetCalculator() {
    setAmount(100000);
    setRate(18);
    setWeeks(52);
    setFrequency('Weekly (Every 7 Days)');
  }

  function downloadSchedule() {
    const rows = ['Week,Due Date,Weekly EMI (₹),Principal (₹),Interest (₹),Outstanding Balance (₹)', ...schedule.map((row) => [row.week, row.due, Math.round(row.payment), Math.round(row.principal), Math.round(row.interest), Math.round(row.balance)].join(','))];
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'krotra-weekly-repayment-schedule.csv';
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="emi-page">
      <section className="emi-hero" aria-labelledby="emi-page-title">
        <div className="emi-container emi-hero-inner">
          <div className="emi-hero-copy">
            <span className="emi-pill">Loan Calculator</span>
            <h1 id="emi-page-title">Weekly <span>EMI Calculator</span></h1>
            <p>Plan your loan easily with our simple and transparent weekly repayment calculator.</p>
            <div className="emi-hero-points"><span><i className="bi bi-calculator" /> Easy to Use</span><span><i className="bi bi-layers" /> Instant Calculation</span><span><i className="bi bi-shield-check" /> Plan Your Repayment</span></div>
          </div>
          <div className="emi-hero-art"><img src={calculatorImage} alt="Krotra customer planning a loan" /><span className="emi-art-phone"><i className="bi bi-calculator" /><strong>Weekly EMI<br />Calculator</strong></span></div>
        </div>
      </section>

      <section className="emi-main emi-container" aria-label="Weekly EMI calculator">
        <div className="emi-panels">
          <form className="emi-calc-card" onSubmit={(event) => event.preventDefault()}>
            <h2><i className="bi bi-calculator" /> Calculate Your Weekly EMI</h2>
            <label className="emi-field"><span><i className="bi bi-cash-coin" /> Loan Amount</span><output>{formatRupees(amount)}</output><input type="range" min="10000" max="1000000" step="5000" value={amount} onChange={(event) => setAmount(Number(event.target.value))} /><small><span>₹ 10,000</span><span>₹ 10,00,000</span></small></label>
            <label className="emi-field"><span><i className="bi bi-percent" /> Interest Rate <b>(Per Annum)</b></span><output>{rate.toFixed(2)} <em>%</em></output><input type="range" min="8" max="36" step="0.5" value={rate} onChange={(event) => setRate(Number(event.target.value))} /><small><span>8%</span><span>36%</span></small></label>
            <label className="emi-field"><span><i className="bi bi-calendar3" /> Loan Tenure</span><output>{weeks} <em>Weeks</em></output><input type="range" min="4" max="156" step="1" value={weeks} onChange={(event) => setWeeks(Number(event.target.value))} /><small><span>4 Weeks</span><span>156 Weeks (3 Years)</span></small></label>
            <label className="emi-select-field"><span><i className="bi bi-calendar-week" /> Repayment Frequency</span><select value={frequency} onChange={(event) => setFrequency(event.target.value)}><option>Weekly (Every 7 Days)</option><option>Monthly</option></select></label>
            <div className="emi-form-actions"><button type="submit"><i className="bi bi-calculator" /> Calculate Weekly EMI</button><button type="button" onClick={resetCalculator}><i className="bi bi-arrow-clockwise" /> Reset</button></div>
          </form>

          <aside className="emi-summary-card" aria-live="polite">
            <div className="emi-summary-heading"><span><i className="bi bi-check-lg" /></span><div><h2>Your Loan Summary</h2><p>Based on the details you've entered</p></div></div>
            <div className="emi-summary-total"><i className="bi bi-calendar-week" /><span>Weekly EMI (Repayment)</span><strong>{formatRupees(weeklyPayment)}</strong></div>
            <dl><div><dt><i className="bi bi-coin" /> Loan Amount</dt><dd>{formatRupees(amount)}</dd></div><div><dt><i className="bi bi-percent" /> Interest Rate (Per Annum)</dt><dd>{rate.toFixed(2)}%</dd></div><div><dt><i className="bi bi-calendar3" /> Loan Tenure</dt><dd>{weeks} Weeks</dd></div><div><dt><i className="bi bi-calendar-week" /> Repayment Frequency</dt><dd>Weekly</dd></div><div><dt><i className="bi bi-database" /> Total Interest (Approx.)</dt><dd>{formatRupees(totalInterest)}</dd></div><div><dt><i className="bi bi-wallet2" /> Total Repayment (Approx.)</dt><dd>{formatRupees(totalRepayment)}</dd></div></dl>
          </aside>
        </div>

        <section className="emi-schedule-card" aria-labelledby="emi-schedule-title">
          <div className="emi-schedule-heading"><div><i className="bi bi-calendar-week" /><span><h2 id="emi-schedule-title">Repayment Schedule (Weekly)</h2><p>A week-wise break-up of your loan repayment.</p></span></div><button type="button" onClick={downloadSchedule}><i className="bi bi-download" /> Download Schedule (PDF)</button></div>
          <div className="emi-table-wrap"><table><thead><tr><th>Week</th><th>Due Date</th><th>Weekly EMI (₹)</th><th>Principal (₹)</th><th>Interest (₹)</th><th>Outstanding Balance (₹)</th></tr></thead><tbody>{visibleSchedule.map((row, index) => row ? <tr key={row.week} className={row.week === weeks ? 'last-row' : ''}><td>{row.week}</td><td>{row.due}</td><td>{Math.round(row.payment).toLocaleString('en-IN')}</td><td>{Math.round(row.principal).toLocaleString('en-IN')}</td><td>{Math.round(row.interest).toLocaleString('en-IN')}</td><td>{Math.round(row.balance).toLocaleString('en-IN')}</td></tr> : <tr key={`ellipsis-${index}`} className="ellipsis-row"><td>...</td><td>...</td><td>...</td><td>...</td><td>...</td><td>...</td></tr>)}</tbody></table></div>
        </section>

        <section className="emi-benefits" aria-label="Calculator benefits"><div><i className="bi bi-shield-check" /><span><strong>Transparent Calculation</strong><small>Know your repayment before you apply.</small></span></div><div><i className="bi bi-lightning-charge" /><span><strong>Flexible Tenure</strong><small>Choose a tenure that fits your needs.</small></span></div><div><i className="bi bi-coin" /><span><strong>Weekly Repayment</strong><small>Small, manageable weekly instalments.</small></span></div><div><i className="bi bi-hand-thumbs-up" /><span><strong>Plan with Confidence</strong><small>Make better financial decisions.</small></span></div></section>
        <section className="emi-cta"><div className="emi-cta-icon"><i className="bi bi-clipboard2-check" /></div><div><h2>Ready to Apply for a Loan?</h2><p>Get started with a simple enquiry and our team will guide you through the next steps.</p></div><Link to="/contact">Loan Enquiry <i className="bi bi-arrow-right" /></Link></section>
      </section>
    </main>
  );
}
