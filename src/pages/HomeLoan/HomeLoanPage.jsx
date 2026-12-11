import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import homeLightBanner from '../../assets/home/home-loan-banner.webp';
import homeDarkBanner from '../../assets/home/home-loan-banner-dark.webp';
import '../../styles/home-loan-page.css';
import '../../styles/service-loan-pages-ui.css';
import CTASection from '../../components/common/CTASection.jsx';

const faqs = [
  { question: 'What is the eligible loan amount for a home loan?', answer: 'The eligible amount depends on your income, credit profile, property and the lender’s applicable policy.' },
  { question: 'What is the interest rate for a home loan?', answer: 'The applicable interest rate depends on the lender’s terms and your application. The calculator provides an estimate only.' },
  { question: 'Can I apply with a co-applicant?', answer: 'A spouse or family member may be added as a co-applicant, subject to the lender’s eligibility criteria.' },
  { question: 'How long does the approval take?', answer: 'Approval time varies based on document verification, property checks and the lender’s review process.' },
  { question: 'What types of properties are eligible?', answer: 'Property eligibility depends on the lender’s policy and verification of the relevant property documents.' },
];

const steps = [
  ['bi-laptop', '1. Apply Online', 'Fill a simple enquiry form with your details.'],
  ['bi-file-earmark-check', '2. Verification', 'Our team reviews your information.'],
  ['bi-bank', '3. Approval', 'Get loan approval as per your profile.'],
  ['bi-key', '4. Disbursement', 'Loan amount released as per agreement.'],
];

function emi(amount, years, rate) {
  const r = rate / 1200;
  const n = years * 12;

  if (!r) return amount / n;

  const factor = (1 + r) ** n;
  return (amount * r * factor) / (factor - 1);
}

const money = (value) => `₹${Math.round(value).toLocaleString('en-IN')}`;

export default function HomeLoanPage() {
  const [amount, setAmount] = useState(2500000);
  const [rate, setRate] = useState(9);
  const [years, setYears] = useState(20);
  const [openFaq, setOpenFaq] = useState(null);

  const monthly = useMemo(() => emi(amount, years, rate), [amount, years, rate]);
  const repayment = monthly * years * 12;
  const interest = repayment - amount;

  return (
    <main className="home-loan-page">
      <section className="home-loan-hero position-relative responsive-banner-hero">
        <div className="top-0 start-0 position-absolute w-100 h-100 d-flex align-items-center justify-content-center">

        
            <div className="container">
            <div className="home-loan-hero-inner">
                <div>
                <h1>
                Home <span>Loan</span>
                </h1>
                <p>
                Turn your dream of owning a home into reality with our simple and
                transparent home loan support.
                </p>
                <Link
                className="home-loan-button home-loan-button-gold"
                to="/apply-loan"
                >
                Get Started <i className="bi bi-arrow-right" />
                </Link>
                </div>
                
            </div>
            </div>
        </div>
        <div className="home-loan-hero-image-wrapper">
             <img decoding="async"
              className="home-loan-hero-image-light"
              src={homeLightBanner}
              alt="Modern home and happy homeowners"
            />
            <img decoding="async"
              className="home-loan-hero-image-dark"
              src={homeDarkBanner}
              alt="Modern home and happy homeowners"
            />
        </div>
      </section>

      <section className="home-loan-calculator-main">
        <div className="container">
            <div className="home-loan-calculator-inner">
                <div className="home-loan-calculator">
                    <h2>
                        <i className="bi bi-calculator" /> <span>Loan Amount &amp; EMI Calculator</span>
                    </h2>
                    <Slider
                        label="Loan Amount"
                        icon="bi-currency-rupee"
                        value={amount}
                        min={500000}
                        max={10000000}
                        step={50000}
                        display={money(amount)}
                        onChange={setAmount}
                        left="₹ 5,00,000"
                        right="₹ 1,00,00,000"
                    />
                    <Slider
                        label="Interest Rate (Per Annum)"
                        icon="bi-percent"
                        value={rate}
                        min={6}
                        max={15}
                        step={0.25}
                        display={`${rate.toFixed(2)} %`}
                        onChange={setRate}
                        left="6.00%"
                        right="15.00%"
                    />
                    <label className="home-loan-tenure">
                        <span>
                        <i className="bi bi-calendar3" /> Loan Tenure
                        </span>
                        <select
                        value={years}
                        onChange={(event) => setYears(Number(event.target.value))}
                        >
                        <option value="10">10 Years</option>
                        <option value="15">15 Years</option>
                        <option value="20">20 Years</option>
                        <option value="25">25 Years</option>
                        <option value="30">30 Years</option>
                        </select>
                    </label>

                    <div className="home-loan-results">
                        <span>
                        Monthly EMI<strong>{money(monthly)}</strong>
                        </span>
                        <span>
                        Total Interest<strong>{money(interest)}</strong>
                        </span>
                        <span>
                        Total Repayment<strong>{money(repayment)}</strong>
                        </span>
                    </div>

                    <div className="home-loan-calc-actions">
                        <button type="button">
                        <i className="bi bi-calculator" /> Calculate EMI
                        </button>
                        <button
                        type="button"
                        onClick={() => {
                            setAmount(2500000);
                            setRate(9);
                            setYears(20);
                        }}
                        >
                        <i className="bi bi-arrow-clockwise" /> Reset
                        </button>
                    </div>
                </div>

                <aside className="home-loan-why">
                <h2>Why Choose Our Home Loan?</h2>
                {[
                    [
                    'bi-house',
                    'Higher Loan Amount',
                    'Support for your home buying or construction needs.',
                    ],
                    [
                    'bi-percent',
                    'Competitive Interest',
                    'Reasonable and transparent interest rates.',
                    ],
                    [
                    'bi-calendar3',
                    'Flexible Tenure',
                    'Choose a repayment period that suits you.',
                    ],
                    [
                    'bi-hand-thumbs-up',
                    'Simple Process',
                    'Easy application with dedicated support.',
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

      <section className="home-loan-info-grid">
        <div className="home-loan-container">
        <Info
          title="Eligibility"
          icon="bi-person-check"
          items={[
            'Indian resident (18–65 years)',
            'Stable income (salaried or self-employed)',
            'Good credit profile',
            'Co-applicant can be added (spouse or family member)',
          ]}
        />
        <Info
          title="Required Documents"
          icon="bi-file-earmark-text"
          items={[
            'Identity Proof (Aadhaar / PAN / Voter ID)',
            'Address Proof (Aadhaar / Utility Bill / Rental Agreement)',
            'Income Proof (Salary Slip / Bank Statement / ITR)',
            'Property Documents (Agreement / Allotment / Title Proof)',
          ]}
        />
        </div>
      </section>

      <section className="home-loan-steps">
        <div className="home-loan-container">
        <div className="home-loan-heading">
          <p>How to Apply – Simple Steps</p>
        </div>
        <div className="home-loan-step-grid">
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
      </section>

      <section className="home-loan-faq">
        <div className="home-loan-container">
        <div className="home-loan-heading">
          <p>Frequently Asked Questions</p>
        </div>
        {faqs.map(({ question, answer }, index) => (
          <div className="home-loan-faq-item" key={question}>
            <button
              type="button"
              className={openFaq === index ? 'open' : ''}
              aria-expanded={openFaq === index}
              aria-controls={`home-loan-faq-answer-${index}`}
              onClick={() => setOpenFaq(openFaq === index ? null : index)}
            >
              <span>{question}</span>
              <i className={`bi ${openFaq === index ? 'bi-chevron-up' : 'bi-chevron-down'}`} aria-hidden="true" />
            </button>
            <div id={`home-loan-faq-answer-${index}`} hidden={openFaq !== index}>
              <p className="home-loan-faq-answer">{answer}</p>
            </div>
          </div>
        ))}
        </div>
      </section>

      <CTASection
        icon="bi-house-heart"
        title="Ready to Own Your Dream Home?"
        description="Apply for a home loan today and take the first step towards your own home."
        buttonText="Apply Now"
        to="/apply-loan"
      />
    </main>
  );
}

function Slider({
  label,
  icon,
  value,
  min,
  max,
  step,
  display,
  onChange,
  left,
  right,
}) {
  return (
    <label className="home-loan-slider">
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
      <small>
        <em>{left}</em>
        <em>{right}</em>
      </small>
    </label>
  );
}

function Info({ title, icon, items }) {
  return (
    <article className="home-loan-info">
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
