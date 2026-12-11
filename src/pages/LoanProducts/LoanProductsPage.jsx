import { useState } from 'react';
import { Link } from 'react-router-dom';
import businessImage from '../../assets/home/business-card.webp';
import carImage from '../../assets/home/car-card.webp';
import homeImage from '../../assets/home/home-card.webp';
import personalImage from '../../assets/home/personal-card.webp';
import supportImage from '../../assets/home/support-woman.webp';
import '../../styles/loan-products.css';

const products = [
  {
    title: 'Business Loan',
    image: businessImage,
    alt: 'Business owner standing in his shop',
    copy: 'Business finance.',
    details: ['Explore funding', 'Repayment terms', 'Check eligibility'],
  },
  {
    title: 'Car Loan',
    image: carImage,
    alt: 'Silver car on a tree-lined road',
    copy: 'Vehicle finance.',
    details: ['New or used car', 'Upfront costs', 'Review total cost'],
  },
  {
    title: 'Home Loan',
    image: homeImage,
    alt: 'Modern home with a green lawn',
    copy: 'Home finance.',
    details: ['Plan extra costs', 'Repayment terms', 'Check eligibility'],
  },
  {
    title: 'Personal Loan',
    image: personalImage,
    alt: 'Man holding a phone and smiling',
    copy: 'Personal finance.',
    details: ['Choose amount', 'Compare fees', 'Plan repayments'],
  },
];

const benefits = [
  ['shield', 'Trusted & Reliable', 'Dependable guidance.'],
  ['clock', 'Quick Process', 'Simple, faster steps.'],
  ['layers', 'Multiple Options', 'Options for your needs.'],
  ['support', 'Customer Support', 'Help when you need it.'],
];

const benefitIcons = {
  shield: <><path d="M12 3 19 6v5c0 4.7-2.8 8-7 10-4.2-2-7-5.3-7-10V6l7-3Z" /><path d="m9 12 2 2 4-5" /></>,
  clock: <><circle cx="13" cy="12" r="8" /><path d="M13 8v4l3 2M5 4 2.5 6.5M2.5 6.5H6" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
  support: <><path d="M4 13v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="12" width="4" height="7" rx="2" /><rect x="17" y="12" width="4" height="7" rx="2" /><path d="M17 19a5 5 0 0 1-5 3h-1" /></>,
};

function calculateEmi(amount, months, annualRate) {
  const monthlyRate = annualRate / 1200;

  if (monthlyRate === 0) return Math.round(amount / months);

  const rateFactor = (1 + monthlyRate) ** months;
  return Math.round((amount * monthlyRate * rateFactor) / (rateFactor - 1));
}

function formatRupees(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export default function LoanProductsPage() {
  const [amount, setAmount] = useState(1000000);
  const [years, setYears] = useState(3);
  const [annualRate, setAnnualRate] = useState('10.50');
  const [calculatedEmi, setCalculatedEmi] = useState(32502);
  const rateValue = Number(annualRate);
  const isRateValid = annualRate !== '' && Number.isFinite(rateValue) && rateValue >= 0 && rateValue <= 100;

  function handleCalculate(event) {
    event.preventDefault();
    if (!isRateValid) return;
    setCalculatedEmi(calculateEmi(amount, years * 12, rateValue));
  }

  return (
    <main className="loan-products-page">
      <section className="loan-products-hero pb-0 responsive-banner-hero" aria-labelledby="loan-products-title">
        <div className="container loan-products-hero-inner">
          <div className="loan-products-hero-copy">
            <p className="loan-products-badge">Loan Products</p>
            <h1 id="loan-products-title">
              Flexible Loan Solutions
              <br />
              for Your <span>Every Need</span>
            </h1>
            <p className="loan-products-hero-description">
              Choose from a range of loan options designed to support your
              personal, business and lifestyle needs.
            </p>
            <ul className="loan-products-highlights" aria-label="What to expect">
              <li><span aria-hidden="true">ϟ</span> Simple Process</li>
              <li><span aria-hidden="true">♢</span> Clear &amp; Transparent</li>
              <li><span aria-hidden="true">◌</span> Guided Support</li>
            </ul>
          </div>
          <div className="loan-products-hero-art">
            
            <img decoding="async" src={supportImage} alt="Krotra customer support representative" />
          </div>
        </div>
      </section>

      <section className="loan-products-options" id="loan-options" aria-labelledby="loan-options-title">
        <div className="container loan-products-container">
          <div className="loan-products-heading">
            <p className="loan-products-eyebrow"><span /> Our loan products <span /></p>
            <h2 id="loan-options-title">Explore Our Loan Options</h2>
          </div>

          <div className="loan-products-grid">
            {products.map((product) => (
              <article className="loan-product-card" key={product.title}>
                <img loading="lazy" decoding="async" className="loan-product-image" src={product.image} alt={product.alt} />
                <div className="loan-product-content">
                  <h3>{product.title}</h3>
                  <p>{product.copy}</p>
                  <ul>
                    {product.details.map((detail) => (
                      <li key={detail}><span aria-hidden="true">✓</span>{detail}</li>
                    ))}
                  </ul>
                  <Link className="loan-product-link" to="/contact">
                    Explore options <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      <section className="loan-products-calculator" aria-labelledby="loan-calculator-title">
        <div className="container loan-products-container loan-calculator-layout">
          <div className="loan-calculator-intro">
            <span className="loan-calculator-icon" aria-hidden="true">▦</span>
            <h2 id="loan-calculator-title">EMI Calculator</h2>
            <p>Estimate your monthly EMI.</p>
            <span className="loan-calculator-accent" aria-hidden="true" />
          </div>

          <form className="loan-calculator-controls" id="loan-emi-calculator" onSubmit={handleCalculate}>
            <div className="loan-calculator-amount">
              <div className="loan-calculator-label">
                <label htmlFor="loan-products-amount">Loan Amount</label>
                <output htmlFor="loan-products-amount" aria-live="polite">{formatRupees(amount)}</output>
              </div>
              <input
                id="loan-products-amount"
                type="range"
                min="100000"
                max="5000000"
                step="50000"
                value={amount}
                onChange={(event) => setAmount(Number(event.target.value))}
                aria-valuetext={formatRupees(amount)}
              />
            </div>

            <div className="loan-calculator-options">
              <div className="loan-calculator-terms">
                <span className="loan-calculator-term-label">Tenure</span>
                <div role="group" aria-label="Loan tenure">
                  {[1, 2, 3, 4, 5].map((term) => (
                    <button
                      className={years === term ? 'selected' : ''}
                      type="button"
                      key={term}
                      aria-pressed={years === term}
                      onClick={() => setYears(term)}
                    >
                      {term} Yr
                    </button>
                  ))}
                </div>
              </div>
              <label className="loan-rate-field" htmlFor="loan-products-rate">
                <span>Interest Rate (p.a.)</span>
                <span className="loan-rate-input-wrap">
                  <input
                    id="loan-products-rate"
                    type="number"
                    min="0"
                    max="100"
                    step="0.01"
                    value={annualRate}
                    onChange={(event) => setAnnualRate(event.target.value)}
                    aria-invalid={!isRateValid}
                  />
                  <span aria-hidden="true">%</span>
                </span>
              </label>
            </div>
          </form>

          <div className="loan-calculator-result" aria-live="polite">
            <p>Estimated EMI</p>
            <strong>{formatRupees(calculatedEmi)}<span> / month</span></strong>
            <button type="submit" form="loan-emi-calculator" disabled={!isRateValid}>
              Calculate EMI <span aria-hidden="true">›</span>
            </button>
          </div>

          <p className="loan-calculator-disclaimer">
            Estimate only; the illustrative rate is not an offer. No lenders or products are confirmed.
          </p>
        </div>
      </section>

      <section className="loan-products-benefits" aria-labelledby="loan-benefits-title">
        <div className="container loan-products-container">
          <div className="loan-products-heading loan-products-heading-compact">
            <p className="loan-products-eyebrow"><span /> Why choose Krotra <span /></p>
            <h2 id="loan-benefits-title" className="visually-hidden">Why choose Krotra</h2>
          </div>
          <ul className="loan-benefits-grid">
            {benefits.map(([icon, title, copy]) => (
              <li key={title}>
                <span className="loan-benefit-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" focusable="false">{benefitIcons[icon]}</svg>
                </span>
                <span><strong>{title}</strong><small>{copy}</small></span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
