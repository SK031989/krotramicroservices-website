import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import womenHeroImage from '../../assets/home/women-loan-banner.webp';
import womenFaqImage from '../../assets/home/women-loan-left.webp';
import womenFaqDarkImage from '../../assets/home/women-loan-faq-dark.webp';
import '../../styles/women-loan-page.css';
import CTASection from '../../components/common/CTASection.jsx';

const faqs = [
  {
    question: 'What is a Women Loan?',
    answer: 'A Women Loan provides financial support to women for starting or growing an income-generating activity.',
  },
  {
    question: 'What can the loan amount be used for?',
    answer: 'The loan can be used for business setup, expansion, working capital, or other approved business needs.',
  },
  {
    question: 'Who can apply for a Women Loan?',
    answer: 'Indian women engaged in business, self-employment, or another income-generating activity can apply as per applicable policy.',
  },
  {
    question: 'What is the repayment tenure?',
    answer: 'The repayment tenure depends on the approved loan amount, applicant profile, and applicable policy.',
  },
  {
    question: 'How do I apply for a Women Loan?',
    answer: 'Submit your basic details through the Apply Now form. Our team will review your information and contact you.',
  },
];

const steps = [
  ['bi-file-earmark-check', '1. Submit Enquiry', 'Share your basic details online.'],
  ['bi-search', '2. Verification', 'Our team reviews your information.'],
  ['bi-file-earmark-check', '3. Approval', 'Get approval as per policy.'],
  ['bi-cash-coin', '4. Disbursement', 'Receive financial support for your business.'],
];

const benefits = [
  'Financial support for women entrepreneurs',
  'Flexible loan amounts as per your business need',
  'Affordable and transparent repayment',
  'Helps to achieve financial independence',
];

const eligibility = [
  'Indian citizen (Woman)',
  'Age as per applicable policy',
  'Engaged in business / self-employment / income activity',
  'Satisfactory financial profile',
];

const documents = [
  'Identity Proof (Aadhaar / PAN)',
  'Address Proof',
  'Business / Activity Proof (Shop, Unit, or Work Details)',
  'Income Proof (if available)',
  'Bank Account Details',
];

function emi(amount, months, rate) {
  const r = rate / 1200;

  if (!r) return amount / months;

  const factor = (1 + r) ** months;
  return amount * r * factor / (factor - 1);
}

const money = (value) => `â‚¹${Math.round(value).toLocaleString('en-IN')}`;

export default function WomenLoanPage() {
  const [amount, setAmount] = useState(200000);
  const [rate, setRate] = useState(12);
  const [months, setMonths] = useState(36);
  const [openFaq, setOpenFaq] = useState(null);
  const monthly = useMemo(() => emi(amount, months, rate), [amount, months, rate]);
  const total = monthly * months;

  return (
    <main className="women-loan-page">
      <section
        className="women-loan-hero position-relative responsive-banner-hero"
        style={{ '--women-hero-image': `url(${womenHeroImage})` }}
      >
        <div className="women-loan-hero w-100 top-0 start-0 position-absolute h-100 d-flex align-items-center">
            <div className="container">
          
            <div className="hero-banner-content">
                <h1>Women Loan</h1>
                <p>
                    Financial support for women to start, expand and grow their
                    income-generating activities.
                </p>
                
              <div className="women-loan-points py-3">
                <span>
                  <i className="bi bi-person-heart" /> Women Empowerment
                </span>
                <span>
                  <i className="bi bi-shop" /> Small Business
                </span>
                <span>
                  <i className="bi bi-leaf" /> Self Employment
                </span>
              </div>
              <Link className="women-loan-button" to="/apply-loan">
                    Get Started <i className="bi bi-arrow-right" />
                </Link>
            </div>
            <div className="women-loan-hero-image" aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="women-loan-layout-section">
        <div className="container">
          <div className="women-loan-layout-inner">
            <div className="women-loan-calculator">
              <h2>
                <i className="bi bi-calculator" /> <span>Women Loan Calculator</span>
              </h2>
              <p>Estimate your EMI and plan your business expenses.</p>
              <Slider
                label="Loan Amount"
                icon="bi-currency-rupee"
                value={amount}
                min={50000}
                max={1000000}
                step={10000}
                display={money(amount)}
                onChange={setAmount}
              />
              <Slider
                label="Interest Rate (Per Annum)"
                icon="bi-percent"
                value={rate}
                min={8}
                max={24}
                step={.5}
                display={`${rate.toFixed(2)} %`}
                onChange={setRate}
              />
              <label className="women-loan-tenure">
                <span>Loan Tenure</span>
                <select
                  value={months}
                  onChange={(event) => setMonths(Number(event.target.value))}
                >
                  <option value="12">12 Months</option>
                  <option value="24">24 Months</option>
                  <option value="36">36 Months</option>
                  <option value="60">60 Months</option>
                </select>
              </label>
              <div className="women-loan-results mb-3">
                <span>
                  Monthly EMI<strong>{money(monthly)}</strong>
                </span>
                <span>
                  Total Interest<strong>{money(total - amount)}</strong>
                </span>
                <span>
                  Total Repayment<strong>{money(total)}</strong>
                </span>
              </div>
              <button type="button">
                Calculate EMI <i className="bi bi-arrow-right" />
              </button>
            </div>

            <div className="women-loan-side">
              <aside className="women-loan-benefits">
                <h2>
                  <i className="bi bi-hand-thumbs-up" /> Key Benefits
                </h2>
                <ul>
                  {benefits.map((item) => (
                    <li key={item}>
                      <i className="bi bi-check-circle-fill" />
                      {item}
                    </li>
                  ))}
                </ul>
              </aside>
              <div className="women-loan-info-grid">
                <Info title="Eligibility" icon="bi-people" items={eligibility} />
                <Info
                  title="Required Documents"
                  icon="bi-file-earmark-text"
                  items={documents}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="women-loan-steps">
        <div className="container">
          <div className="women-loan-steps-inner">
            <div className="women-loan-heading">
              <p>How to Apply for Women Loan?</p>
            </div>
            <div className="women-loan-step-grid">
              {steps.map(([icon, title, copy]) => (
                <div key={title}>
                  <i className={`bi ${icon}`} />
                  <strong>{title}</strong>
                  <small>{copy}</small>
                 
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="women-loan-faq-section">
        <div className="container">
          <div className="women-loan-faq-inner">
            <div className="women-loan-faq-image">
              <img loading="lazy" decoding="async"
                className="women-loan-faq-image-light"
                src={womenFaqImage}
                alt="Woman entrepreneur working with sewing equipment"
              />
              <img loading="lazy" decoding="async"
                className="women-loan-faq-image-dark"
                src={womenFaqDarkImage}
                alt="Indian woman entrepreneur with a sewing machine"
              />
            </div>
            <div>
              <div className="women-loan-heading">
                <p>Frequently Asked Questions (FAQ)</p>
              </div>
              {faqs.map(({ question, answer }, index) => (
                <div className="women-loan-faq-item" key={question}>
                  <button
                    type="button"
                    aria-expanded={openFaq === index}
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  >
                    <span>{question}</span>
                    <i
                      className={`bi ${openFaq === index ? 'bi-dash-lg' : 'bi-plus-lg'}`}
                    />
                  </button>
                  {openFaq === index && (
                    <p className="women-loan-faq-answer">{answer}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        className="women-loan-cta"
        icon="bi-shop"
        title="Support Your Business, Grow with Confidence"
        description="Apply for a Women Loan today and take a step towards self-reliance."
        buttonText="Apply Now"
        to="/apply-loan"
      />
    </main>
  );
}

function Slider({ label, icon, value, min, max, step, display, onChange }) {
  return (
    <label className="women-loan-slider">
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
        <i className={`bi ${icon}`} /> {title}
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
