import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import heroImage from '../../assets/hero/agriculture-loan-mockup-hero.webp';
import faqImage from '../../assets/hero/agriculture-loan-mockup-faq.webp';
import eligibilityImage from '../../assets/hero/agriculture-loan-mockup-eligibility.webp';
import documentsImage from '../../assets/hero/agriculture-loan-mockup-documents.webp';
import '../../styles/agriculture-loan-page.css';

const steps = [
  ['bi-pencil-square', '1. Submit Enquiry', 'Share basic details online.'],
  ['bi-search', '2. Verification', 'Our team reviews your information.'],
  ['bi-clipboard-check', '3. Approval', 'Get loan approval based on eligibility.'],
  ['bi-cash-coin', '4. Disbursement', 'Receive funds in your account.'],
];
const benefits = [
  ['bi-leaf', 'Farm Growth', 'Support for crop and farm development.'],
  ['bi-truck', 'Flexible Amount', 'Choose the amount as per your need.'],
  ['bi-calendar3', 'Reasonable Tenure', 'Repayment period that fits your plan.'],
  ['bi-cash-coin', 'Timely Support', 'Quick and simplified process.'],
];
const eligibility = [
  'Indian citizen and resident of service area.',
  'Involved in agriculture or allied activities.',
  'Have a valid identity and address proof.',
  'Ability to repay as per the chosen plan.',
];
const documents = [
  'Identity Proof (Aadhaar / PAN / Voter ID)',
  'Address Proof (Aadhaar / Utility Bill)',
  'Land / Farming Proof (Land Record / Lease / Kisan ID)',
  'Income Proof (if applicable)',
];
const faqs = [
  ['What is an Agriculture Loan?', 'An Agriculture Loan helps cover farming and agricultural expenses.'],
  ['Who can apply for this loan?', 'Indian citizens in the service area who are involved in agriculture or allied activities can apply, subject to eligibility.'],
  ['What is the loan amount and tenure?', 'The calculator estimates repayment for amounts from ₹50,000 to ₹10,00,000 over 6 to 60 months. Actual terms depend on your profile and applicable policies.'],
  ['How is the EMI calculated?', 'The calculator uses the loan amount, annual interest rate and repayment tenure to estimate your monthly instalment.'],
];
const formatMoney = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});
const money = (value) => formatMoney.format(value);

function emi(amount, months, annualRate) {
  const rate = annualRate / 1200;
  if (rate === 0) return amount / months;
  const factor = (1 + rate) ** months;
  return amount * rate * factor / (factor - 1);
}

export default function AgricultureLoanPage() {
  const [amount, setAmount] = useState(200000);
  const [rate, setRate] = useState(12);
  const [months, setMonths] = useState(36);
  const results = useRef(null);
  const monthly = emi(amount, months, rate);
  const total = monthly * months;
  const estimates = [
    ['bi-wallet2', 'Monthly EMI', monthly],
    ['bi-database', 'Total Interest (Approx.)', total - amount],
    ['bi-calendar3', 'Total Repayment (Approx.)', total],
  ];

  return (
    <main className="agriculture-loan-landing">
      <section className="agriculture-loan-hero responsive-banner-hero" aria-labelledby="agriculture-title">
        <img decoding="async" className="agriculture-loan-art" src={heroImage} alt="Farmer standing in a field with a tractor in the background" fetchPriority="high" />
        <div className="container">
          <div className="agriculture-loan-hero-copy">
            <span className="agriculture-loan-kicker"><Icon name="bi-leaf" /> Agriculture Loan</span>
            <h1 id="agriculture-title">Agriculture <span>Loan</span></h1>
            <p>Financial support for your farming needs and agricultural growth.</p>
            <Link className="agriculture-loan-button" to="/apply-loan">Get Started <Icon name="bi-arrow-right" /></Link>
          </div>
        </div>
      </section>

      <section className="agriculture-loan-section" aria-label="Loan calculator and estimated repayment">
        <div className="container">
          <div className="agriculture-loan-calculator-grid">
            <article className="agriculture-loan-calculator">
              <h2><Icon name="bi-calculator" /> Loan &amp; EMI Calculator</h2>
              <form onSubmit={(event) => { event.preventDefault(); results.current.focus(); }}>
                <Slider id="agriculture-amount" icon="bi-currency-rupee" label="Loan Amount (₹)" min={50000} max={1000000} step={10000} value={amount} format={money} onChange={setAmount} />
                <Slider id="agriculture-rate" icon="bi-percent" label="Interest Rate (Per Annum)" min={8} max={24} step={0.5} value={rate} format={(number) => `${number}%`} display={`${rate.toFixed(2)} %`} onChange={setRate} />
                <Slider id="agriculture-tenure" icon="bi-calendar3" label="Loan Tenure" min={6} max={60} step={1} value={months} format={(number) => `${number} Months`} onChange={setMonths} />
                <button className="agriculture-loan-button" type="submit">Calculate EMI <Icon name="bi-arrow-right" /></button>
              </form>
            </article>
            <article className="agriculture-loan-repayment" ref={results} tabIndex={-1} aria-labelledby="agriculture-repayment-title">
              <h2 id="agriculture-repayment-title"><Icon name="bi-flower1" /> Estimated Repayment</h2>
              <dl>
                {estimates.map(([icon, label, value]) => (
                  <div key={label}>
                    <dt><Icon name={icon} />{label}</dt>
                    <dd>{money(value)}</dd>
                  </div>
                ))}
              </dl>
              <p><Icon name="bi-info-circle" />This is an indicative calculation. Actual terms may vary based on your profile and applicable policies.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="agriculture-loan-section" aria-labelledby="agriculture-benefits-title">
        <div className="container">
          <h2 className="agriculture-loan-heading" id="agriculture-benefits-title">Key Benefits</h2>
          <div className="agriculture-loan-card-grid">
            {benefits.map(([icon, title, copy]) => (
              <article key={title}>
                <Icon name={icon} />
                <div><h3>{title}</h3><p>{copy}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="agriculture-loan-section" aria-label="Eligibility and required documents">
        <div className="container">
          <div className="agriculture-loan-info">
            <Info title="Eligibility" icon="bi-people" items={eligibility} image={eligibilityImage} />
            <Info title="Required Documents" icon="bi-file-earmark-text" items={documents} image={documentsImage} />
          </div>
        </div>
      </section>

      <section className="agriculture-loan-section" aria-labelledby="agriculture-steps-title">
        <div className="container">
          <h2 className="agriculture-loan-heading" id="agriculture-steps-title">How to Apply</h2>
          <ol className="agriculture-loan-card-grid agriculture-loan-steps">
            {steps.map(([icon, title, copy]) => (
              <li key={title}>
                <Icon name={icon} />
                <div><h3>{title}</h3><p>{copy}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="agriculture-loan-section agriculture-loan-faq" aria-labelledby="agriculture-faq-title">
        <div className="container">
          <h2 className="agriculture-loan-heading" id="agriculture-faq-title">Frequently Asked Questions (FAQ)</h2>
          <div className="agriculture-loan-faq-layout">
            <div>
              {faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}<Icon name="bi-plus-lg" /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
            <img decoding="async" src={faqImage} alt="Farmer looking across a green field at sunset" loading="lazy" />
          </div>
        </div>
      </section>
    </main>
  );
}

function Slider({ id, icon, label, value, min, max, step, format, display = format(value), onChange }) {
  return (
    <div className="agriculture-loan-slider">
      <Icon name={icon} />
      <div>
        <div className="agriculture-loan-field">
          <label htmlFor={id}>{label}</label>
          <output htmlFor={id}>{display}</output>
        </div>
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-valuetext={display}
          style={{ '--agriculture-progress': `${100 * (value - min) / (max - min)}%` }}
          onChange={(event) => onChange(Number(event.target.value))}
        />
        <div className="agriculture-loan-limits"><span>{format(min)}</span><span>{format(max)}</span></div>
      </div>
    </div>
  );
}

function Info({ title, icon, items, image }) {
  return (
    <article>
      <h2><Icon name={icon} />{title}</h2>
      <div className="agriculture-loan-info-body">
        <ul>{items.map((item) => <li key={item}><Icon name="bi-check-circle-fill" />{item}</li>)}</ul>
        <img decoding="async" src={image} alt="" loading="lazy" />
      </div>
    </article>
  );
}

function Icon({ name }) {
  return <i className={`bi ${name}`} aria-hidden="true" />;
}
