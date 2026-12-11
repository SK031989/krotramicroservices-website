import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import heroManImage from '../../assets/home/hero-man.webp';
import supportWomanImage from '../../assets/home/support-woman.webp';
import serviceMicrofinanceImg from '../../assets/home/service-microfinance.webp';
import serviceWomenImg from '../../assets/home/review-deepika.webp';
import serviceBusinessImg from '../../assets/home/service-business.webp';
import serviceEducationImg from '../../assets/home/service-education.webp';
import serviceRuralImg from '../../assets/home/service-rural.webp';
import homeCardImage from '../../assets/home/home-card.webp';
import carCardImage from '../../assets/home/car-card.webp';
import reviewRakeshImg from '../../assets/home/review-rakesh.webp';
import reviewDeepikaImg from '../../assets/home/review-deepika.webp';
import reviewImranImg from '../../assets/home/review-imran.webp';
import partnerSbi from '../../assets/home/partner-sbi.webp';
import partnerHdfc from '../../assets/home/partner-hdfc.webp';
import partnerIcici from '../../assets/home/partner-icici.webp';
import partnerAxis from '../../assets/home/partner-axis.webp';
import partnerKotak from '../../assets/home/partner-kotak.webp';
import partnerPnb from '../../assets/home/partner-pnb.webp';
import '../../styles/home-hero.css';
import '../../styles/home-sections.css';

const impactStats = [
  { icon: 'chart', value: '10,000+', label: 'People Supported' },
  { icon: 'people', value: '2,500+', label: 'Micro Loans' },
  { icon: 'shop', value: '850+', label: 'Small Businesses' },
  { icon: 'leaf', value: '50+', label: 'Communities' },
];

const highlights = [
  { icon: 'wallet', title: '₹25 Cr+', copy: 'Financial Support' },
  { icon: 'people', title: '10,000+', copy: 'Beneficiaries' },
  { icon: 'pin', title: 'Kathua', copy: 'Operational Area' },
  { icon: 'calendar', title: 'Weekly', copy: 'Repayment Option' },
];

const services = [
  {
    icon: 'home',
    title: 'Microfinance Support',
    copy: 'Flexible financial support for individual and family needs.',
    image: serviceMicrofinanceImg,
    route: '/services',
  },
  {
    icon: 'people',
    title: 'Women Empowerment',
    copy: 'Financial support for women to start and grow their business.',
    image: serviceWomenImg,
    route: '/women-loan',
  },
  {
    icon: 'briefcase',
    title: 'Small Business Loan',
    copy: 'Support for local entrepreneurs, shops and self-employment.',
    image: serviceBusinessImg,
    route: '/business-loan',
  },
  {
    icon: 'grad',
    title: 'Education & Skill Development',
    copy: 'Financial assistance for education and vocational training.',
    image: serviceEducationImg,
    route: '/education-loan',
  },
  {
    icon: 'rural',
    title: 'Rural Livelihood',
    copy: 'Support for dairy, agriculture and other rural income activities.',
    image: serviceRuralImg,
    route: '/agriculture-loan',
  },
];

const whyChoose = [
  { icon: 'shield', title: 'Secure & Reliable', copy: 'Your information is safe with us.' },
  { icon: 'bolt', title: 'Quick & Simple Process', copy: 'Easy application and faster support.' },
  { icon: 'support', title: 'Dedicated Support', copy: 'Our team is always ready to help you.' },
  { icon: 'chart', title: 'Community Impact', copy: 'Creating sustainable growth in local communities.' },
];

const processSteps = [
  { icon: 'document', title: 'Apply Online', copy: 'Share basic details' },
  { icon: 'check', title: 'Verification', copy: 'Our team reviews your request' },
  { icon: 'handshake', title: 'Approval', copy: 'Get approval with clear terms' },
  { icon: 'wallet', title: 'Disbursement', copy: 'Receive funds in your account' },
  { icon: 'calendar', title: 'Repayment', copy: 'Pay weekly as per schedule' },
];

const testimonials = [
  {
    quote: '“Krotra helped me expand my small shop with easy and timely support.”',
    name: 'Rakesh Sharma',
    role: 'Shop Owner, Kathua',
    avatar: reviewRakeshImg,
  },
  {
    quote: '“The support I received for my business gave me confidence and independence.”',
    name: 'Deepika Verma',
    role: 'Entrepreneur',
    avatar: reviewDeepikaImg,
  },
  {
    quote: '“A transparent and helpful process. The team is very supportive.”',
    name: 'Imran Khan',
    role: 'Individual Borrower',
    avatar: reviewImranImg,
  },
];

const partners = [
  { name: 'SBI', logo: partnerSbi },
  { name: 'HDFC BANK', logo: partnerHdfc },
  { name: 'ICICI Bank', logo: partnerIcici },
  { name: 'AXIS BANK', logo: partnerAxis },
  { name: 'Kotak Mahindra Bank', logo: partnerKotak },
  { name: 'Punjab National Bank', logo: partnerPnb },
];

function Icon({ name }) {
  const paths = {
    wallet: <><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 9h18M15 14h3" /></>,
    people: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18M8 14h2M12 14h2M16 14h2M8 18h2M12 18h2" /></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></>,
    bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />,
    support: <><path d="M4 13v-1a8 8 0 0 1 16 0v1" /><rect x="2" y="13" width="4" height="6" rx="1.5" /><rect x="18" y="13" width="4" height="6" rx="1.5" /><path d="M18 19a4 4 0 0 1-4 3h-2" /></>,
    chart: <><path d="M4 20h16M7 16v-4M12 16V8M17 16v-6" /></>,
    shop: <><path d="M3 9 5 4h14l2 5" /><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" /><path d="M5 12v8h14v-8M10 20v-5h4v5" /></>,
    leaf: <><path d="M11 20A7 7 0 0 1 4 13c0-5 5-9 14-9 0 9-4 14-9 14h2Z" /><path d="M4 20c3-3 6-6 10-8" /></>,
    home: <><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V20h14V9.5" /><path d="M10 20v-6h4v6" /></>,
    briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" /></>,
    grad: <><path d="m2 10 10-5 10 5-10 5-10-5Z" /><path d="M6 12v5c3 2.5 9 2.5 12 0v-5" /><path d="M22 10v6" /></>,
    rural: <><path d="M12 21V9" /><path d="M12 13c-3.5 0-6-2.5-6-6 3.5 0 6 2.5 6 6Z" /><path d="M12 11c3.5 0 6-2.5 6-6-3.5 0-6 2.5-6 6Z" /><path d="M5 21h14" /></>,
    calculator: <><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M8 6h8M8 10h2M14 10h2M8 14h2M14 14h2M8 18h2M14 18h2" /></>,
    document: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M8 13h8M8 17h5" /></>,
    check: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16 9" /></>,
    handshake: <><path d="m11 17 2 2a1 1 0 1 0 3-3" /><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" /><path d="m21 3 1 11h-2" /><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" /><path d="M3 4h8" /></>,
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function calculateLoanBreakdown(amount, months, annualRate) {
  const monthlyRate = annualRate / 1200;
  const factor = (1 + monthlyRate) ** months;
  const monthlyEmi = (amount * monthlyRate * factor) / (factor - 1);
  const totalRepayment = Math.round(monthlyEmi * months);
  const totalInterest = Math.max(0, totalRepayment - amount);
  const weeklyEmi = Math.round(totalRepayment / (months * (51.139 / 12)));
  return { weeklyEmi, totalInterest, totalRepayment };
}

export default function HomePage() {
  const [amount, setAmount] = useState(50000);
  const [months, setMonths] = useState(12);
  const [interestRate, setInterestRate] = useState(24.98);
  const [emiCalculated, setEmiCalculated] = useState(false);
  const [testimonialOffset, setTestimonialOffset] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTestimonialOffset((current) => (current + 1) % testimonials.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, []);

  const { weeklyEmi, totalInterest, totalRepayment } = calculateLoanBreakdown(amount, months, interestRate);
  const minAmount = 10000;
  const maxAmount = 500000;
  const amountProgress = Math.min(100, Math.max(0, ((amount - minAmount) / (maxAmount - minAmount)) * 100));

  const visibleTestimonials = testimonials.map((_, idx) => testimonials[(idx + testimonialOffset) % testimonials.length]);

  const handleAmountInput = (event) => {
    const digitsOnly = event.target.value.replace(/[^0-9]/g, '');
    if (!digitsOnly) {
      setAmount(minAmount);
      return;
    }
    const parsed = Math.min(maxAmount, Math.max(minAmount, Number(digitsOnly)));
    setAmount(parsed);
  };

  return (
    <main className="home-page">
      {/* 1. Hero Section */}
      <section className="home-hero responsive-banner-hero" aria-labelledby="home-hero-title">
        <div className="home-hero-photo" aria-hidden="true">
          <img fetchPriority="high" decoding="async" src={heroManImage} alt="" />
        </div>

        <svg className="home-hero-curve" viewBox="0 0 1440 520" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="heroLeftGrad" x1="0%" y1="0%" x2="100%" y2="85%">
              <stop offset="0%" stopColor="var(--hero-grad-1, #e5f0d8)" />
              <stop offset="55%" stopColor="var(--hero-grad-2, #f5f9ef)" />
              <stop offset="100%" stopColor="var(--hero-grad-3, #ffffff)" />
            </linearGradient>
            <linearGradient id="heroGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f5c042" />
              <stop offset="100%" stopColor="#d99616" />
            </linearGradient>
          </defs>
          <path d="M0,0 L715,0 C588,128 538,312 608,520 L0,520 Z" fill="url(#heroLeftGrad)" />
          <path d="M0,412 Q165,458 360,520 L0,520 Z" fill="var(--hero-wave-left, #d8e8c6)" opacity="0.72" />
          <path d="M715,0 C588,128 538,312 608,520 L581,520 C516,312 574,128 707,0 Z" fill="url(#heroGoldGrad)" />
          <polygon points="1225,520 1440,416 1440,468 1310,520" fill="url(#heroGoldGrad)" />
          <polygon points="1285,520 1440,450 1440,520" fill="#075c42" />
        </svg>

        <div className="container">
          <div className="home-hero-inner">
          <div className="home-hero-content">
            <p className="home-hero-label">Financial Inclusion for Everyone</p>
            <h1 id="home-hero-title">
              Empowering<br />
              People with<br />
              <span>Financial Support</span>
            </h1>
            <p className="home-hero-copy">
              Accessible microfinance, business support and community development for a better tomorrow.
            </p>
            <div className="home-hero-actions">
              <Link className="button button-primary" to="/contact">
                Loan Enquiry <span aria-hidden="true">→</span>
              </Link>
              <Link className="button button-secondary" to="/services">
                Explore Services
              </Link>
            </div>
            <ul className="home-hero-features" aria-label="Our approach">
              <li>
                <span className="home-feature-icon"><Icon name="shield" /></span>
                <strong>Transparent<br />Process</strong>
              </li>
              <li>
                <span className="home-feature-icon"><Icon name="bolt" /></span>
                <strong>Quick<br />Response</strong>
              </li>
              <li>
                <span className="home-feature-icon"><Icon name="people" /></span>
                <strong>Community<br />Focused</strong>
              </li>
            </ul>
          </div>

          <div className="home-hero-art">
            <img fetchPriority="high" decoding="async" className="home-hero-mobile-photo" src={heroManImage} alt="Krotra representative smiling in dark green blazer" />
            <aside className="home-impact-card" aria-label="Our Impact">
              <p><span className="impact-dot" aria-hidden="true">✦</span> Our Impact</p>
              {impactStats.map((stat, idx) => (
                <div className="impact-row" key={stat.label}>
                  <span className={`impact-icon${idx === 0 ? ' is-accent' : ''}`}><Icon name={stat.icon} /></span>
                  <span>
                    <strong>{stat.value}</strong>
                    <small>{stat.label}</small>
                  </span>
                </div>
              ))}
            </aside>
          </div>
          </div>
        </div>
      </section>

      {/* 2. Floating 4-Column Highlights Bar */}
      <div className="home-highlights-wrap">
        <div className="container">
          <section className="home-highlights" aria-label="Krotra highlights">
          {highlights.map((item) => (
            <article key={item.title}>
              <span className="home-highlight-icon"><Icon name={item.icon} /></span>
              <span>
                <strong>{item.title}</strong>
                <small>{item.copy}</small>
              </span>
            </article>
          ))}
          </section>
        </div>
      </div>

      {/* 3. Our Services */}
      <section className="home-solutions-section" aria-labelledby="home-solutions-title">
        <div className="container">
          <div className="home-sections-container">
          <div className="home-section-heading">
            <div>
              <p className="eyebrow"><span aria-hidden="true">—</span> Our Services</p>
              <h2 id="home-solutions-title">Comprehensive Financial Support Solutions</h2>
            </div>
            <Link className="home-section-link" to="/services">
              View All Services <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="home-service-grid">
            {services.map((service, index) => (
              <article className={`home-service-card home-service-card-${index + 1}`} key={service.title}>
                <div className="home-service-copy">
                  <span className="home-service-icon"><Icon name={service.icon} /></span>
                  <h3>{service.title}</h3>
                  <p>{service.copy}</p>
                </div>
                <Link className="home-service-arrow" to={service.route} aria-label={`Explore ${service.title}`}>
                  <span aria-hidden="true">→</span>
                </Link>
                <div className="home-service-portrait">
                  <img decoding="async" src={service.image} alt={service.title} loading="lazy" />
                </div>
              </article>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* 4. EMI Calculator & Why Choose Krotra */}
      <section className="home-finance-section" aria-label="EMI calculator and benefits">
        <div className="container">
          <div className="home-sections-container home-finance-grid">
          <div className="home-emi-card">
            <div className="home-emi-heading">
              <span className="home-emi-icon"><Icon name="calculator" /></span>
              <div>
                <h2>EMI Calculator</h2>
                <p>Calculate your weekly or monthly repayment</p>
              </div>
            </div>

            <div className="home-emi-input-grid">
              <label htmlFor="home-loan-amount-input">
                Loan Amount
                <input
                  id="home-loan-amount-input"
                  type="text"
                  inputMode="numeric"
                  value={`₹${amount.toLocaleString('en-IN')}`}
                  onChange={handleAmountInput}
                  aria-label="Loan Amount"
                />
              </label>
              <label htmlFor="home-loan-tenure">
                Tenure
                <select
                  id="home-loan-tenure"
                  value={months}
                  onChange={(event) => setMonths(Number(event.target.value))}
                >
                  {[6, 12, 18, 24, 36].map((value) => (
                    <option value={value} key={value}>{value} Months</option>
                  ))}
                </select>
              </label>
              <label htmlFor="home-interest-rate">
                Interest Rate (P.A.)
                <input
                  id="home-interest-rate"
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  value={interestRate}
                  onChange={(event) => setInterestRate(Math.min(100, Math.max(0, Number(event.target.value) || 0)))}
                  aria-label="Annual Interest Rate P.A."
                />
                <small className="home-emi-rate-note">{(interestRate / 12).toFixed(2)}% P.M.</small>
              </label>
            </div>

            <div className="home-emi-field">
              <input
                id="home-loan-amount"
                type="range"
                min={minAmount}
                max={maxAmount}
                step="5000"
                value={amount}
                style={{ '--range-progress': `${amountProgress}%` }}
                onChange={(event) => setAmount(Number(event.target.value))}
                aria-label="Loan Amount Slider"
              />
            </div>

            <div className={`home-emi-summary${emiCalculated ? ' is-highlighted' : ''}`} aria-live="polite">
              <div>
                <span>Weekly EMI</span>
                <strong>₹{weeklyEmi.toLocaleString('en-IN')}</strong>
              </div>
              <div>
                <span>Total Interest</span>
                <strong>₹{totalInterest.toLocaleString('en-IN')}</strong>
              </div>
              <div>
                <span>Total Repayment</span>
                <strong>₹{totalRepayment.toLocaleString('en-IN')}</strong>
              </div>
            </div>

            <button
              type="button"
              className="home-emi-button"
              onClick={() => {
                setEmiCalculated(true);
                window.setTimeout(() => setEmiCalculated(false), 600);
              }}
            >
              Calculate EMI <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="home-why-card">
            <div className="home-why-content">
              <h2>Why Choose <span>Krotra?</span></h2>
              <ul>
                {whyChoose.map((item) => (
                  <li key={item.title}>
                    <span><Icon name={item.icon} /></span>
                    <div>
                      <strong>{item.title}</strong>
                      <small>{item.copy}</small>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="home-why-art">
              <img decoding="async" src={supportWomanImage} alt="Krotra customer support representative" loading="lazy" />
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* 5. How It Works */}
      <section className="home-process-section" aria-labelledby="home-process-title">
        <div className="container">
          <div className="home-sections-container">
          <div className="home-process-bar">
            <div className="home-process-intro">
              <h2 id="home-process-title">How It Works</h2>
              <p>A simple and transparent process to get financial support.</p>
            </div>
            <ol className="home-process-steps">
              {processSteps.map((step, index) => (
                <li key={step.title}>
                  <span className="home-process-icon"><Icon name={step.icon} /></span>
                  <strong>{step.title}</strong>
                  <small>{step.copy}</small>
                  {index < processSteps.length - 1 && (
                    <b className="home-process-arrow" aria-hidden="true">→</b>
                  )}
                </li>
              ))}
            </ol>
          </div>
          </div>
        </div>
      </section>

      {/* 6. Manage Your Loan Anytime, Anywhere */}
      <section className="home-app-section" aria-labelledby="home-app-title">
        <div className="container">
          <div className="home-sections-container">
          <div className="home-app-banner">
            <div className="home-app-phones" aria-hidden="true">
              <div className="home-app-phone home-app-phone-back">
                <div className="phone-topbar">krotra</div>
                <div className="phone-screen-body">
                  <img loading="lazy" decoding="async" src={carCardImage} alt="" />
                  <div className="phone-tile"><b>EMI Schedule</b><span>Weekly On Track</span></div>
                  <div className="phone-tile"><b>Make Payment</b><span>UPI / Auto Debit</span></div>
                  <div className="phone-tile"><b>Statements</b><span>Download PDF</span></div>
                </div>
              </div>
              <div className="home-app-phone home-app-phone-front">
                <div className="phone-topbar">krotra</div>
                <div className="phone-hero-card">
                  <span>Your Loan</span>
                  <strong>₹50,000</strong>
                </div>
                <div className="phone-screen-body">
                  <img loading="lazy" decoding="async" src={homeCardImage} alt="" />
                  <div className="phone-tile"><b>EMI Schedule</b><span>Next: ₹1,115</span></div>
                  <div className="phone-tile"><b>Make Payment</b><span>Instant Pay</span></div>
                </div>
              </div>
            </div>

            <div className="home-app-copy">
              <h2 id="home-app-title">Manage Your Loan<br />Anytime, Anywhere</h2>
              <p>Track loans, pay EMIs, view statements and get updates on the Krotra App.</p>
            </div>

            <div className="home-app-badges">
              <Link className="store-badge" to="/contact" aria-label="Get it on Google Play">
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <path fill="#4285F4" d="M3.6 2.3A1.5 1.5 0 0 0 3 3.5v17a1.5 1.5 0 0 0 .6 1.2l9.6-9.7L3.6 2.3Z" />
                  <path fill="#34A853" d="m13.2 12 3.2-3.2-10.7-6A1.5 1.5 0 0 0 3.6 2.3L13.2 12Z" />
                  <path fill="#FBBC05" d="M19.8 10.7 16.4 8.8 13.2 12l3.2 3.2 3.4-1.9a1.5 1.5 0 0 0 0-2.6Z" />
                  <path fill="#EA4335" d="m3.6 21.7 2.1-.5 10.7-6L13.2 12l-9.6 9.7Z" />
                </svg>
                <span><small>GET IT ON</small><strong>Google Play</strong></span>
              </Link>
              <Link className="store-badge" to="/contact" aria-label="Download on the App Store">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                  <path d="M16.7 12.7c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.1.8-.6 0-1.6-.8-2.7-.7-1.4 0-2.7.8-3.4 2.1-1.5 2.5-.4 6.3 1 8.3.7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.7-.7 1.3 0 1.6.7 2.7.7 1.1 0 1.8-1 2.5-2 .8-1.1 1.1-2.2 1.1-2.3 0 0-2.2-.8-2.2-3.4Zm-2.1-6.2c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 2-.5 2.5-1.2Z" />
                </svg>
                <span><small>Download on the</small><strong>App Store</strong></span>
              </Link>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* 7. What Our Beneficiaries Say */}
      <section className="home-testimonials-section" aria-labelledby="home-testimonials-title">
        <div className="container">
          <div className="home-sections-container">
          <div className="home-lined-heading">
            <span aria-hidden="true" />
            <h2 id="home-testimonials-title">What Our Beneficiaries Say</h2>
            <span aria-hidden="true" />
          </div>

          <div className="home-testimonials-wrap">
            <button
              type="button"
              className="testimonial-nav-btn"
              onClick={() => setTestimonialOffset((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
              aria-label="Previous testimonial"
            >
              ‹
            </button>

            <div className="home-testimonials-grid">
              {visibleTestimonials.map((item) => (
                <article className="home-testimonial-card" key={item.name}>
                  <p className="testimonial-quote">{item.quote}</p>
                  <div className="testimonial-footer">
                    <div className="testimonial-author">
                      <img decoding="async" src={item.avatar} alt={item.name} loading="lazy" />
                      <div>
                        <strong>{item.name}</strong>
                        <small>{item.role}</small>
                      </div>
                    </div>
                    <span className="testimonial-stars" aria-label="5 out of 5 stars">★★★★★</span>
                  </div>
                </article>
              ))}
            </div>

            <button
              type="button"
              className="testimonial-nav-btn"
              onClick={() => setTestimonialOffset((prev) => (prev + 1) % testimonials.length)}
              aria-label="Next testimonial"
            >
              ›
            </button>
          </div>
          </div>
        </div>
      </section>

      {/* 8. Our Banking & Service Partners */}
      <section className="home-partners-section" aria-labelledby="home-partners-title">
        <div className="container">
          <div className="home-sections-container">
          <div className="home-lined-heading home-lined-heading-sm">
            <span aria-hidden="true" />
            <h2 id="home-partners-title">Our Banking &amp; Service Partners</h2>
            <span aria-hidden="true" />
          </div>

          <div className="home-partners-marquee" aria-label="Our banking and service partners">
            <div className="home-partners-grid">
              {[...partners, ...partners].map((partner, index) => (
                <div className="home-partner-card" key={`${partner.name}-${index}`}>
                  <img decoding="async" src={partner.logo} alt={partner.name} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
          </div>
        </div>
      </section>
    </main>
  );
}
