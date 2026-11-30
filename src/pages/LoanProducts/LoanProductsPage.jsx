import { useState } from 'react';
import { Link } from 'react-router-dom';
import businessImage from '../../assets/home/business-card.png';
import carImage from '../../assets/home/car-card.png';
import homeImage from '../../assets/home/home-card.png';
import personalImage from '../../assets/home/personal-card.png';
import supportImage from '../../assets/home/support-woman.png';
import '../../styles/loan-products.css';

const products = [
  {
    title: 'Business Loan',
    image: businessImage,
    alt: 'Business owner standing in his shop',
    copy: 'Explore financing ideas that could support your business plans.',
    details: ['Business needs and costs', 'Repayment options to compare', 'Eligibility depends on assessment'],
  },
  {
    title: 'Car Loan',
    image: carImage,
    alt: 'Silver car on a tree-lined road',
    copy: 'Learn what to consider when planning to finance a vehicle.',
    details: ['Vehicle and upfront costs', 'Compare the total cost', 'Terms vary by provider'],
  },
  {
    title: 'Home Loan',
    image: homeImage,
    alt: 'Modern home with a green lawn',
    copy: 'Understand common finance considerations for a home purchase.',
    details: ['Plan for associated costs', 'Review repayment schedules', 'Check eligibility requirements'],
  },
  {
    title: 'Personal Loan',
    image: personalImage,
    alt: 'Man holding a phone and smiling',
    copy: 'See what to look at when exploring finance for personal needs.',
    details: ['Borrow only what you need', 'Compare fees and interest', 'Consider your repayments'],
  },
];

const benefits = [
  ['✓', 'Clear information', 'Understand costs and conditions before deciding.'],
  ['↗', 'Compare carefully', 'Review the full repayment amount, not just the monthly figure.'],
  ['▱', 'More than one option', 'Explore categories that may suit different needs.'],
  ['◌', 'Guided support', 'Contact our team if you have questions.'],
];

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
  const annualRate = 10.5;
  const months = years * 12;
  const monthlyEmi = calculateEmi(amount, months, annualRate);

  return (
    <main className="loan-products-page">
      <section className="loan-products-hero" aria-labelledby="loan-products-title">
        <div className="loan-products-hero-inner">
          <div className="loan-products-hero-copy">
            <p className="loan-products-badge">Loan Products</p>
            <h1 id="loan-products-title">
              Flexible Loan Solutions
              <br />
              for Your <span>Every Need</span>
            </h1>
            <p className="loan-products-hero-description">
              Explore common finance categories and learn what to consider
              before choosing an option.
            </p>
            <ul className="loan-products-highlights" aria-label="What to expect">
              <li><span aria-hidden="true">↯</span> Clear information</li>
              <li><span aria-hidden="true">✓</span> Compare with care</li>
              <li><span aria-hidden="true">◌</span> Guided support</li>
            </ul>
          </div>
          <div className="loan-products-hero-art">
            <div className="loan-products-hero-orbit" aria-hidden="true" />
            <img src={supportImage} alt="Krotra customer support representative" />
          </div>
        </div>
      </section>

      <section className="loan-products-options" id="loan-options" aria-labelledby="loan-options-title">
        <div className="loan-products-container">
          <div className="loan-products-heading">
            <p className="loan-products-eyebrow"><span /> Our loan products <span /></p>
            <h2 id="loan-options-title">Explore Our Loan Options</h2>
          </div>

          <div className="loan-products-grid">
            {products.map((product) => (
              <article className="loan-product-card" key={product.title}>
                <img className="loan-product-image" src={product.image} alt={product.alt} />
                <div className="loan-product-content">
                  <h3>{product.title}</h3>
                  <p>{product.copy}</p>
                  <ul>
                    {product.details.map((detail) => (
                      <li key={detail}><span aria-hidden="true">✓</span>{detail}</li>
                    ))}
                  </ul>
                  <Link className="loan-product-link" to="/contact">
                    Ask about this category <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <aside className="loan-products-notice" aria-label="Important loan product information">
            <span className="loan-products-notice-icon" aria-hidden="true">i</span>
            <p>
              These categories are for general information only. No loan offers,
              lenders, rates, fees, limits or repayment terms have been confirmed
              for applications through this website.
            </p>
          </aside>
        </div>
      </section>

      <section className="loan-products-calculator" aria-labelledby="loan-calculator-title">
        <div className="loan-products-container loan-calculator-layout">
          <div className="loan-calculator-intro">
            <span className="loan-calculator-icon" aria-hidden="true">▦</span>
            <h2 id="loan-calculator-title">EMI Calculator</h2>
            <p>Adjust the example amount and term to see an indicative estimate.</p>
            <span className="loan-calculator-accent" aria-hidden="true" />
          </div>

          <div className="loan-calculator-controls">
            <div className="loan-calculator-amount">
              <div className="loan-calculator-label">
                <label htmlFor="loan-products-amount">Example loan amount</label>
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
              <div className="loan-calculator-range"><span>₹1 lakh</span><span>₹50 lakh</span></div>
            </div>

            <div className="loan-calculator-terms">
              <span className="loan-calculator-term-label">Term</span>
              <div role="group" aria-label="Example loan term">
                {[1, 2, 3, 4, 5].map((term) => (
                  <button
                    className={years === term ? 'selected' : ''}
                    type="button"
                    key={term}
                    aria-pressed={years === term}
                    onClick={() => setYears(term)}
                  >
                    {term} {term === 1 ? 'Yr' : 'Yrs'}
                  </button>
                ))}
              </div>
              <p>Example annual rate: {annualRate}%</p>
            </div>
          </div>

          <div className="loan-calculator-result" aria-live="polite">
            <p>Indicative EMI</p>
            <strong>{formatRupees(monthlyEmi)}<span> / month</span></strong>
            <small>Illustrative estimate only</small>
          </div>

          <p className="loan-calculator-disclaimer">
            This example uses a fixed 10.5% annual rate for illustration. It is not a
            quote or loan offer; actual eligibility, rates, fees and repayments may differ.
          </p>
        </div>
      </section>

      <section className="loan-products-benefits" aria-labelledby="loan-benefits-title">
        <div className="loan-products-container">
          <div className="loan-products-heading loan-products-heading-compact">
            <p className="loan-products-eyebrow"><span /> Why choose Krotra <span /></p>
            <h2 id="loan-benefits-title" className="visually-hidden">Why choose Krotra</h2>
          </div>
          <ul className="loan-benefits-grid">
            {benefits.map(([icon, title, copy]) => (
              <li key={title}>
                <span className="loan-benefit-icon" aria-hidden="true">{icon}</span>
                <span><strong>{title}</strong><small>{copy}</small></span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
