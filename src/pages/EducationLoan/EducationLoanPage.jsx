import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import heroImage from '../../assets/hero/education-loan-mockup-hero.webp';
import faqImage from '../../assets/hero/education-loan-mockup-faq.webp';
import '../../styles/education-loan-page.css';

const highlights = [
  ['bi-mortarboard', 'Higher Education'],
  ['bi-book', 'Skill Development'],
  ['bi-award', 'Future Opportunities'],
];
const benefits = [
  'Support for higher studies in India or abroad',
  'Flexible loan amount as per your education need',
  'Affordable and transparent repayment',
  'Helps you invest in a better career',
];
const eligibility = [
  'Indian citizen (Student / Parent)',
  'Admission in a recognized educational institution',
  'Age as per applicable policy',
  'Satisfactory financial profile',
];
const documents = [
  'Identity Proof (Aadhaar / PAN)',
  'Address Proof',
  'Admission / Fee Confirmation Letter',
  'Academic Documents (Last qualification)',
  'Income Proof (Student / Parent)',
];
const steps = [
  ['bi-pencil-square', '1. Submit Enquiry', 'Share your basic details online.'],
  ['bi-search', '2. Verification', 'Our team reviews your information.'],
  ['bi-file-earmark-check', '3. Approval', 'Get approval as per policy.'],
  ['bi-cash-coin', '4. Disbursement', 'Receive financial support for your education.'],
];
const faqs = [
  ['What is an Education Loan?', 'An Education Loan helps finance the cost of higher studies.'],
  ['What can the loan amount be used for?', 'It can help cover tuition and other approved education expenses.'],
  ['Who can apply for an Education Loan?', 'An Indian student or parent can apply, subject to the eligibility criteria and applicable policy.'],
  ['What is the repayment tenure?', 'You can estimate repayments over 36, 48, 60 or 84 months in the calculator. Your available tenure depends on your loan terms.'],
  ['How do I apply for an Education Loan?', 'Select Apply Now and submit your enquiry with your basic details.'],
];

const money = (value) => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
}).format(value);

function emi(amount, months, annualRate) {
  const rate = annualRate / 1200;
  if (rate === 0) return amount / months;
  const factor = (1 + rate) ** months;
  return amount * rate * factor / (factor - 1);
}

export default function EducationLoanPage() {
  const [amount, setAmount] = useState(500000);
  const [rate, setRate] = useState(12);
  const [months, setMonths] = useState(60);
  const results = useRef(null);
  const monthly = emi(amount, months, rate);
  const total = monthly * months;

  return (
    <main className="education-loan-landing">
      <section className="education-loan-hero responsive-banner-hero" aria-labelledby="education-title">
        <img decoding="async" className="education-loan-hero-art" src={heroImage} alt="Two students with books on a college campus" fetchPriority="high" />
        <div className="container">
          <div className="education-loan-hero-copy">
            <h1 id="education-title">Education Loan</h1>
            <p>Financial support for your higher education and a brighter future.</p>
            <LoanLink>Get Started</LoanLink>
            <ul className="education-loan-highlights">
              {highlights.map(([icon, title]) => (
                <li key={title}><Icon name={icon} /><span>{title}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="education-loan-overview" aria-label="Calculator, benefits and eligibility">
        <div className="container">
          <div className="education-loan-layout">
            <article className="education-loan-calculator" aria-labelledby="education-calculator-title">
              <div className="education-loan-calculator-heading">
                <Icon name="bi-calculator" />
                <div>
                  <h2 id="education-calculator-title">Education Loan Calculator</h2>
                  <p>Estimate your EMI and plan your education expenses.</p>
                </div>
              </div>
              <form onSubmit={(event) => { event.preventDefault(); results.current.focus(); }}>
                <Slider id="education-amount" label="Loan Amount" value={amount} min={100000} max={2000000} step={10000} display={money(amount)} onChange={setAmount} />
                <Slider id="education-rate" label="Interest Rate (Per Annum)" value={rate} min={8} max={24} step={0.5} display={`${rate.toFixed(2)} %`} onChange={setRate} />
                <label className="education-loan-field">
                  <span>Loan Tenure</span>
                  <select value={months} onChange={(event) => setMonths(Number(event.target.value))}>
                    {[36, 48, 60, 84].map((term) => <option key={term} value={term}>{term} Months</option>)}
                  </select>
                </label>
                <div className="education-loan-results" ref={results} tabIndex={-1} role="group" aria-label="EMI estimate">
                  <span>Monthly EMI<strong>{money(monthly)}</strong></span>
                  <span>Total Interest<strong>{money(total - amount)}</strong></span>
                  <span>Total Repayment<strong>{money(total)}</strong></span>
                </div>
                <button className="education-loan-button" type="submit">Calculate EMI <Icon name="bi-arrow-right" /></button>
              </form>
            </article>
            <div className="education-loan-info">
              <Info title="Key Benefits" icon="bi-mortarboard" items={benefits} className="education-loan-benefits" />
              <Info title="Eligibility" icon="bi-people" items={eligibility} />
              <Info title="Required Documents" icon="bi-file-earmark-text" items={documents} />
            </div>
          </div>
        </div>
      </section>

      <section className="education-loan-steps" aria-labelledby="education-steps-title">
        <div className="container">
          <h2 id="education-steps-title">How to Apply for Education Loan?</h2>
          <ol className="education-loan-step-grid">
            {steps.map(([icon, title, copy]) => (
              <li key={title}>
                <Icon name={icon} />
                <h3>{title}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="education-loan-faq" aria-labelledby="education-faq-title">
        <div className="container">
          <div className="education-loan-faq-layout">
            <img decoding="async" src={faqImage} alt="Graduation cap, books, globe and diploma" loading="lazy" />
            <div>
              <h2 id="education-faq-title">Frequently Asked Questions (FAQ)</h2>
              {faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}<Icon name="bi-plus-lg" /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="education-loan-cta-section" aria-labelledby="education-cta-title">
        <div className="container">
          <div className="education-loan-cta">
            <Icon name="bi-book" />
            <div>
              <h2 id="education-cta-title">Invest in Your Education, Build a Better Future</h2>
              <p>Apply for an Education Loan today and take the next step towards your goals.</p>
            </div>
            <LoanLink>Apply Now</LoanLink>
          </div>
        </div>
      </section>
    </main>
  );
}

function Slider({ id, label, value, min, max, step, display, onChange }) {
  return (
    <div className="education-loan-slider">
      <div className="education-loan-field">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>{display}</output>
      </div>
      <input
        id={id}
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        aria-valuetext={display}
        style={{ '--education-progress': `${100 * (value - min) / (max - min)}%` }}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}

function Info({ title, icon, items, className }) {
  return (
    <article className={className}>
      <h2><Icon name={icon} />{title}</h2>
      <ul>{items.map((item) => <li key={item}><Icon name="bi-check-circle-fill" />{item}</li>)}</ul>
    </article>
  );
}

function LoanLink({ children }) {
  return <Link className="education-loan-button" to="/apply-loan">{children}<Icon name="bi-arrow-right" /></Link>;
}

function Icon({ name }) {
  return <i className={`bi ${name}`} aria-hidden="true" />;
}
