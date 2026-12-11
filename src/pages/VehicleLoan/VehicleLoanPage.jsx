import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import vehicleScene from '../../assets/hero/car-bike-loan-faq-hd.webp';
import heroBanner from '../../assets/hero/car-bike-loan-banner-hd.webp';
import '../../styles/vehicle-loan-page.css';

const faqs = [
  'What is the maximum loan amount I can get?',
  'What is the loan tenure for a Car/Bike Loan?',
  'How is the EMI calculated?',
  'Is a down payment required?',
];
const steps = [
  ['bi-file-earmark-check', '1. Submit Enquiry', 'Share your details online.'],
  ['bi-search', '2. Verification', 'Our team reviews your information.'],
  [
    'bi-file-earmark-text',
    '3. Approval',
    'Get a loan decision based on eligibility.',
  ],
  [
    'bi-car-front',
    '4. Get Your Vehicle',
    'Complete the process and own your car or bike.',
  ],
];
function emi(amount, years, rate) {
  const r = rate / 1200;
  const n = years * 12;
  if (!r) return amount / n;
  const f = (1 + r) ** n;
  return (amount * r * f) / (f - 1);
}
const money = (value) => `₹${Math.round(value).toLocaleString('en-IN')}`;

export default function VehicleLoanPage() {
  const [amount, setAmount] = useState(500000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(5);
  const monthly = useMemo(
    () => emi(amount, years, rate),
    [amount, years, rate],
  );
  const total = monthly * years * 12;
  return (
    <main className="vehicle-loan-page">
      <section
        className="vehicle-loan-hero vehicle-loan-banner-section responsive-banner-hero"
        aria-labelledby="vehicle-loan-title"
      >
        <img decoding="async"
          className="vehicle-loan-banner"
          src={heroBanner}
          alt="White SUV and motorbike on a tree-lined road"
          fetchPriority="high"
        />
        <div className="container">
          <div className="vehicle-loan-editable-hero">
            <div className="vehicle-loan-banner-copy">
              <h1 id="vehicle-loan-title" className="text-white">
                Car/Bike <span>Loan</span>
              </h1>
              <p>
                Get financial support to own your dream car or bike with an easy
                and transparent process.
              </p>
              <Link className="vehicle-loan-button" to="/apply-loan">
                Get Started{' '}
                <i className="bi bi-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="container">
          <div className="vehicle-loan-top-grid">
            <div className="vehicle-loan-calculator">
              <h2>
                <i className="bi bi-calculator" />{' '}
                <span>Loan &amp; EMI Calculator</span>
              </h2>
              <Slider
                label="Loan Amount"
                icon="bi-currency-rupee"
                value={amount}
                min={50000}
                max={2000000}
                step={10000}
                display={money(amount)}
                onChange={setAmount}
              />
              <div className="vehicle-loan-two-fields">
                <Slider
                  label="Interest Rate (Per Annum)"
                  icon="bi-percent"
                  value={rate}
                  min={8}
                  max={18}
                  step={0.5}
                  display={`${rate.toFixed(2)} %`}
                  onChange={setRate}
                />
                <label>
                  <span>Loan Tenure</span>
                  <select
                    value={years}
                    onChange={(event) => setYears(Number(event.target.value))}
                  >
                    <option value="3">3 Years</option>
                    <option value="5">5 Years</option>
                    <option value="7">7 Years</option>
                  </select>
                </label>
              </div>
              <div className="vehicle-loan-results">
                <span>
                  Monthly EMI<strong>{money(monthly)}</strong>
                </span>
                <span>
                  Total Interest<strong>{money(total - amount)}</strong>
                </span>
                <span>
                  Total Payment<strong>{money(total)}</strong>
                </span>
              </div>
              <button type="button">
                Calculate EMI <i className="bi bi-arrow-right" />
              </button>
            </div>
            <aside className="vehicle-loan-benefits">
              <h2>
                <i className="bi bi-award" /> <span>Key Benefits</span>
              </h2>
              {[
                [
                  'bi-car-front',
                  'Attractive Interest Rate',
                  'Competitive and transparent pricing.',
                ],
                [
                  'bi-calendar3',
                  'Flexible Tenure',
                  'Choose a repayment period that suits you.',
                ],
                [
                  'bi-currency-rupee',
                  'Higher Loan Amount',
                  'Financial support for a wide range of vehicles.',
                ],
                [
                  'bi-lightning-charge',
                  'Quick & Simple Process',
                  'Hassle-free enquiry and fast response.',
                ],
              ].map(([icon, title, copy]) => (
                <div key={title}>
                  <i className={`bi ${icon}`} />
                  <p>
                    <strong>{title}</strong>
                    <small>{copy}</small>
                  </p>
                </div>
              ))}
            </aside>
          </div>
        </div>
      </section>
      <section>
        <div className="container">
          <div className="vehicle-loan-info">
            <Info
              title="Eligibility Criteria"
              icon="bi-people"
              items={[
                'Indian resident aged between 21 to 60 years.',
                'Stable source of income.',
                'Sufficient repayment capacity.',
                'Good credit history (if available).',
              ]}
            />
            <Info
              title="Required Documents"
              icon="bi-file-earmark-text"
              items={[
                'Identity Proof (Aadhaar / PAN / Voter ID)',
                'Address Proof (Aadhaar / Utility Bill)',
                'Income Proof (Salary Slip / Bank Statement)',
                'Vehicle Details (Proforma Invoice / Quotation)',
              ]}
            />
          </div>
        </div>
      </section>
      <section>
        <div className="container">
          <div className="vehicle-loan-steps">
            <div className="vehicle-loan-heading">
              <p>How to Apply – Simple Steps</p>
            </div>
            <div className="vehicle-loan-step-grid">
              {steps.map(([icon, title, copy], index) => (
                <div key={title}>
                  <i className={`bi ${icon}`} />
                  <strong>{title}</strong>
                  <small>{copy}</small>
                  {index < steps.length - 1 && (
                    <b>
                      <i className="bi bi-arrow-right" />
                    </b>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="container">
          <div className="vehicle-loan-faq">
            <div className="vehicle-loan-faq-image">
              <img loading="lazy" decoding="async" src={vehicleScene} alt="Vehicle loan illustration" />
            </div>
            <div>
              <h2>
                <i className="bi bi-chat-heart" /> Frequently Asked Questions
                (FAQ)
              </h2>
              {faqs.map((faq, index) => (
                <details key={faq}>
                  <summary>
                    {faq}
                    <i className="bi bi-plus-lg" />
                  </summary>
                  <p>
                    {
                      [
                        'The amount depends on your income, vehicle value and lender eligibility assessment.',
                        'Available repayment periods depend on the lender and your eligibility. Use the calculator to compare options.',
                        'EMI is calculated using the loan amount, annual interest rate and repayment tenure on a reducing balance basis.',
                        'A down payment may be required depending on the vehicle and lender terms.',
                      ][index]
                    }
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
function Slider({ label, icon, value, min, max, step, display, onChange }) {
  return (
    <label className="vehicle-loan-slider">
      <span>
        <i className={`bi ${icon}`} /> {label}
        <output>{display}</output>
      </span>
      <input
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}
function Info({ title, icon, items }) {
  return (
    <article>
      <h2>
        <i className={`bi ${icon}`} /> <span>{title}</span>
      </h2>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <i className="bi bi-check-circle-fill" />
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}
