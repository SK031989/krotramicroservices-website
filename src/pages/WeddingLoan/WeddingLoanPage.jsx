import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import weddingImage from '../../assets/hero/wedding-mockup-couple.webp';
import giftImage from '../../assets/hero/wedding-mockup-gift.webp';
import '../../styles/wedding-loan-page.css';

const minAmount = 50000;
const maxAmount = 1000000;
const benefits = [
  ['bi-gem', 'Plan Your Big Day', 'Arrange wedding expenses with financial support.'],
  ['bi-database', 'Flexible Amount', 'Choose a loan amount as per your needs.'],
  ['bi-calendar3', 'Convenient Tenure', 'Repayment plans that work for you.'],
  ['bi-shield-check', 'Transparent Process', 'Simple, fair and hassle-free process.'],
];
const steps = [
  ['bi-pencil-square', '1. Apply Online', 'Fill a simple enquiry form with your details.'],
  ['bi-search', '2. Verification', 'Our team reviews your information.'],
  ['bi-check-circle', '3. Approval', 'Get loan approval with clear terms.'],
  ['bi-cash-coin', '4. Disbursement', 'Receive funds in your account.'],
];
const faqs = [
  ['What is the maximum loan amount I can apply for?', 'The calculator supports amounts up to ₹10,00,000. Your eligible loan amount is confirmed after review.'],
  ['How long does it take to get loan approval?', 'Approval timing depends on the review of your application and documents.'],
  ['Can I prepay my loan before the tenure ends?', 'Check your loan agreement for prepayment terms and any applicable charges.'],
];
const money = (value) => `₹ ${Math.round(value).toLocaleString('en-IN')}`;

function emi(amount, months, rate) {
  const monthlyRate = rate / 1200;
  const factor = (1 + monthlyRate) ** months;
  return amount * monthlyRate * factor / (factor - 1);
}

export default function WeddingLoanPage() {
  const [amount, setAmount] = useState(300000);
  const [rate, setRate] = useState('18.000');
  const [months, setMonths] = useState(36);
  const results = useRef(null);
  const annualRate = Number(rate);
  const validRate = annualRate >= 8 && annualRate <= 30;
  const monthly = validRate ? emi(amount, months, annualRate) : null;
  const total = monthly * months;

  return (
    <main className="wedding-loan-landing">
      <section className="wedding-loan-hero responsive-banner-hero" aria-labelledby="wedding-title">
        <img decoding="async" className="wedding-loan-art" src={weddingImage} alt="Bride and groom celebrating their wedding" fetchPriority="high" />
        <div className="container">
          <div className="wedding-loan-hero-copy">
            <h1 id="wedding-title" className="text-white">
              Wedding <span>Loan</span>
            </h1>
            <p>Financial support to make your special day more memorable.</p>
            <Link className="wedding-loan-button" to="/apply-loan">
              Get Started <i className="bi bi-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Loan calculator and benefits">
        <div className="container">
          <div className="wedding-loan-top-grid">
            <article className="wedding-loan-calculator" aria-labelledby="wedding-calculator-title">
              <h2 id="wedding-calculator-title"><span><i className="bi bi-file-earmark-spreadsheet" aria-hidden="true" /> Loan Calculator</span></h2>
              <form onSubmit={(event) => { event.preventDefault(); results.current.focus(); }}>
                <div className="wedding-loan-field">
                  <label htmlFor="wedding-amount">Loan Amount</label>
                  <output htmlFor="wedding-amount">{money(amount)}</output>
                </div>
                <input
                  id="wedding-amount"
                  className="wedding-loan-range"
                  type="range"
                  value={amount}
                  min={minAmount}
                  max={maxAmount}
                  step={10000}
                  aria-valuetext={money(amount)}
                  style={{ '--wedding-progress': `${100 * (amount - minAmount) / (maxAmount - minAmount)}%` }}
                  onChange={(event) => setAmount(Number(event.target.value))}
                />
                <div className="wedding-loan-limits"><span>{money(minAmount)}</span><span>{money(maxAmount)}</span></div>
                <label className="wedding-loan-field">
                  <span>Loan Tenure</span>
                  <select value={months} onChange={(event) => setMonths(Number(event.target.value))}>
                    {[12, 24, 36, 48].map((term) => <option key={term} value={term}>{term} Months</option>)}
                  </select>
                </label>
                <label className="wedding-loan-field">
                  <span>Interest Rate (Per Annum)</span>
                  <span className="wedding-loan-rate">
                    <input type="number" min="8" max="30" step="0.5" required value={rate} onChange={(event) => setRate(event.target.value)} />
                    <span aria-hidden="true">%</span>
                  </span>
                </label>
                <div className="wedding-loan-results" ref={results} tabIndex={-1} aria-label="EMI estimate" role="group">
                  <span>Monthly EMI<strong>{validRate ? money(monthly) : '—'}</strong></span>
                  <span>Total Interest<strong>{validRate ? money(total - amount) : '—'}</strong></span>
                  <span>Total Repayment<strong>{validRate ? money(total) : '—'}</strong></span>
                </div>
                <button className="wedding-loan-button" type="submit">Calculate EMI <i className="bi bi-arrow-right" aria-hidden="true" /></button>
              </form>
            </article>
            <article className="wedding-loan-benefits" aria-labelledby="wedding-benefits-title">
              <h2 id="wedding-benefits-title">Key Benefits</h2>
              <div className="wedding-loan-benefit-grid">
                {benefits.map(([icon, title, copy]) => (
                  <article key={title}>
                    <i className={`bi ${icon}`} aria-hidden="true" />
                    <div><h3>{title}</h3><p>{copy}</p></div>
                  </article>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section aria-label="Eligibility and documents">
        <div className="container">
          <div className="wedding-loan-info">
            <Info title="Eligibility Criteria" icon="bi-people" items={['Age: 21 to 60 years', 'Stable source of income', 'Residing in our operational area', 'Valid identity and address proof']} />
            <Info title="Required Documents" icon="bi-file-earmark-text" items={['Identity Proof (Aadhaar / PAN / Voter ID)', 'Address Proof (Aadhaar / Utility Bill)', 'Income Proof (Salary Slip / Bank Statement / ITR)', 'Wedding Estimate (e.g., vendor quote or plan details)']} />
          </div>
        </div>
      </section>

      <section className="wedding-loan-steps" aria-labelledby="wedding-steps-title">
        <div className="container">
          <h2 className="wedding-loan-heading" id="wedding-steps-title">How to Apply</h2>
          <ol className="wedding-loan-step-grid">
            {steps.map(([icon, title, copy]) => (
              <li key={title}>
                <i className={`bi ${icon}`} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wedding-loan-faq" aria-labelledby="wedding-faq-title">
        <div className="container">
          <h2 className="wedding-loan-heading" id="wedding-faq-title">Frequently Asked Questions</h2>
          <div className="wedding-loan-faq-list mt-3">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}<i className="bi bi-chevron-down" aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="wedding-loan-cta-section" aria-labelledby="wedding-cta-title">
        <div className="container">
          <div className="wedding-loan-cta">
            <img decoding="async" src={giftImage} alt="" loading="lazy" />
            <div>
              <h2 id="wedding-cta-title"><span>Make Your Wedding Dreams a Reality</span></h2>
              <p>Apply for a Wedding Loan today and celebrate your special day with peace of mind.</p>
            </div>
            <Link className="wedding-loan-button" to="/apply-loan">Apply Now <i className="bi bi-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function Info({ title, icon, items }) {
  return (
    <article>
      <h2><i className={`bi ${icon}`} aria-hidden="true" /> {title}</h2>
      <ul>
        {items.map((item) => <li key={item}><i className="bi bi-check-circle-fill" aria-hidden="true" />{item}</li>)}
      </ul>
    </article>
  );
}
