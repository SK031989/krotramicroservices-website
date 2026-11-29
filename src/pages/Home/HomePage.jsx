import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import homeLoanImage from '../../assets/hero/home-loan-scene.png';
import carLoanImage from '../../assets/hero/car-loan-scene.png';
import weddingLoanImage from '../../assets/hero/wedding-loan-scene.png';
import personalLoanImage from '../../assets/hero/personal-loan-scene.png';
import '../../styles/home-hero.css';

const heroSlides = [
  {
    id: 'home',
    label: 'Home Loan',
    heading: 'Find a place to call',
    highlight: 'home.',
    copy: 'Explore home loan options for your plans and learn what to consider before taking the next step.',
    action: 'Explore Home Loans',
    secondaryAction: 'See how it works',
    features: ['Competitive Interest Rates', 'Quick Approval', 'Trusted Support', 'Secure & Transparent'],
    tagline: 'Your Dream Home... Our Support...',
    image: homeLoanImage,
  },
  {
    id: 'car',
    label: 'Car Loan',
    heading: 'Drive Your Dream',
    highlight: 'Car',
    copy: 'Get a Car Loan with easy process, attractive interest rates and flexible repayment options.',
    action: 'Apply for Car Loan',
    secondaryAction: 'Learn More',
    features: ['Quick Approval', 'Attractive Interest Rate', 'Flexible Repayment', '100% Secure'],
    tagline: 'Your Dream Drive Starts Here...',
    image: carLoanImage,
  },
  {
    id: 'wedding',
    label: 'Wedding Loan',
    heading: 'Make Your Dream Wedding',
    highlight: 'a Reality',
    copy: 'Get easy and affordable Wedding Loan to plan your special day without financial worries.',
    action: 'Apply for Wedding Loan',
    secondaryAction: 'Learn More',
    features: ['Quick Approval', 'Attractive Interest Rate', 'Flexible Repayment', '100% Secure'],
    tagline: 'Because Every Celebration Matters...',
    image: weddingLoanImage,
  },
  {
    id: 'personal',
    label: 'Personal Loan',
    heading: 'Turn Your Dreams',
    highlight: 'Into Reality',
    copy: 'Get quick and easy Personal Loan with flexible terms and minimal documentation.',
    action: 'Apply for Personal Loan',
    secondaryAction: 'Learn More',
    features: ['Quick Approval', 'Low Interest Rate', 'Flexible Repayment', '100% Secure'],
    tagline: 'Trusted by Thousands. Your Financial Partner.',
    image: personalLoanImage,
  },
];

const loanOptions = [
  { icon: '↗', title: 'Personal loans', copy: 'Flexible funding for the plans, projects and moments that matter.', href: '/loan-products' },
  { icon: '⌁', title: 'Vehicle finance', copy: 'Explore finance options for the next vehicle on your list.', href: '/loan-products' },
  { icon: '↻', title: 'Debt consolidation', copy: 'Learn how combining repayments may simplify your finances.', href: '/loan-products' },
  { icon: '⌂', title: 'Home projects', copy: 'Make room for the improvements you have been putting off.', href: '/loan-products' },
];

const steps = [
  ['01', 'Tell us what you need', 'Share a few details about your plans and the kind of support you are looking for.'],
  ['02', 'Explore your options', 'Our team will help you understand the next steps and information you may need.'],
  ['03', 'Choose what works for you', 'Take the time to review any offer, costs and terms before making a decision.'],
];

export default function HomePage() {
  const [amount, setAmount] = useState(25000);
  const [years, setYears] = useState(4);
  const [activeSlide, setActiveSlide] = useState(0);
  const monthlyPrincipal = useMemo(() => Math.round(amount / (years * 12)), [amount, years]);
  const slide = heroSlides[activeSlide];
  const featureSymbols = ['⌂', '↯', '♧', '✓'];
  const goToSlide = (index) => {
    setActiveSlide((index + heroSlides.length) % heroSlides.length);
  };

  return (
    <main className="home-page">
      <section className="hero home-hero" aria-roledescription="carousel" aria-label="Loan options">
        <div className="hero-content home-hero-content" key={slide.id} aria-live="polite">
          <p className="eyebrow"><span className="eyebrow-dot" /> {slide.label}</p>
          <h1>{slide.heading} <em>{slide.highlight}</em></h1>
          <p className="hero-copy">{slide.copy}</p>
          <ul className="hero-feature-list">
            {slide.features.map((feature, index) => (
              <li key={feature}>
                <span className="hero-feature-icon" aria-hidden="true">{featureSymbols[index]}</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <div className="actions">
            <Link className="button button-primary" to="/loan-products">{slide.action} <span aria-hidden="true">→</span></Link>
            <Link className="button button-secondary" to="/how-it-works">{slide.secondaryAction} <span aria-hidden="true">→</span></Link>
          </div>
          <p className="hero-tagline">{slide.tagline}</p>
          <div className="hero-slider-controls" aria-label="Choose a loan slide">
            <button type="button" className="hero-slider-arrow" onClick={() => goToSlide(activeSlide - 1)} aria-label="Previous loan slide">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <div className="hero-slider-dots" role="group" aria-label="Loan slides">
              {heroSlides.map((item, index) => (
                <button
                  type="button"
                  key={item.id}
                  className={index === activeSlide ? 'hero-slider-dot active' : 'hero-slider-dot'}
                  onClick={() => goToSlide(index)}
                  aria-label={`Show ${item.label} slide`}
                  aria-pressed={index === activeSlide}
                />
              ))}
            </div>
            <button type="button" className="hero-slider-arrow" onClick={() => goToSlide(activeSlide + 1)} aria-label="Next loan slide">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
            </button>
            <span className="hero-slide-count" aria-hidden="true">0{activeSlide + 1} / 0{heroSlides.length}</span>
          </div>
        </div>

        <div className={`hero-art home-hero-art home-hero-art-${slide.id}`}>
          <img key={slide.id} className="home-hero-image" src={slide.image} alt={slide.label} />
        </div>
      </section>

      <section className="estimator-wrap" aria-labelledby="estimator-title">
        <div className="estimator page">
          <div className="estimator-intro">
            <p className="eyebrow">Start with a number</p>
            <h2 id="estimator-title">What could fit your plans?</h2>
            <p>Adjust the amount and timeframe to explore a simple monthly baseline.</p>
            <Link to="/contact" className="estimator-link">Get a personal estimate <span aria-hidden="true">→</span></Link>
          </div>
          <div className="estimator-controls">
            <label className="range-label" htmlFor="loan-amount"><span>How much are you considering?</span><strong>${amount.toLocaleString('en-AU')}</strong></label>
            <input id="loan-amount" type="range" min="5000" max="50000" step="1000" value={amount} style={{ background: `linear-gradient(to right, #6e9a64 0%, #6e9a64 ${((amount - 5000) / 45000) * 100}%, #d9dfd1 ${((amount - 5000) / 45000) * 100}%, #d9dfd1 100%)` }} onChange={(event) => setAmount(Number(event.target.value))} />
            <div className="range-ends"><span>$5,000</span><span>$50,000</span></div>
            <label className="term-label" htmlFor="loan-term">Over what timeframe?</label>
            <div className="term-options" id="loan-term" role="group" aria-label="Choose a timeframe">
              {[2, 3, 4, 5, 6, 7].map((term) => <button type="button" key={term} className={years === term ? 'term-option selected' : 'term-option'} aria-pressed={years === term} onClick={() => setYears(term)}>{term} yrs</button>)}
            </div>
          </div>
          <div className="estimate-result"><span className="result-label">Principal-only baseline</span><strong><small>$</small>{monthlyPrincipal.toLocaleString('en-AU')}<small> / month</small></strong><span className="result-note">Excludes interest, fees and charges</span><Link className="button button-primary result-button" to="/contact">Start a conversation <span aria-hidden="true">↗</span></Link></div>
        </div>
        <p className="estimate-disclaimer">Illustration only. This is the selected amount divided evenly across the chosen timeframe. It is not a repayment quote and does not include interest, fees or charges.</p>
      </section>

      <section className="trust-strip" aria-label="Krotra service values"><div className="trust-inner"><span><b>✳</b> Clear next steps</span><i /><span><b>♡</b> People-first support</span><i /><span><b>↗</b> Your pace, your choice</span><i /><span><b>⌂</b> Here when you need us</span></div></section>

      <section className="loan-section page">
        <div className="section-heading"><div><p className="eyebrow">Find your kind of finance</p><h2>Made for the moves<br />that matter to you.</h2></div><Link className="text-link" to="/loan-products">Explore loan options <span aria-hidden="true">→</span></Link></div>
        <div className="loan-grid">{loanOptions.map((loan, index) => <Link className={`loan-card loan-card-${index + 1}`} to={loan.href} key={loan.title}><span className="loan-icon" aria-hidden="true">{loan.icon}</span><span className="loan-arrow" aria-hidden="true">↗</span><h3>{loan.title}</h3><p>{loan.copy}</p><span className="card-link">Explore option <span aria-hidden="true">→</span></span></Link>)}</div>
        <div className="business-banner"><div className="business-icon" aria-hidden="true">✳</div><div><p className="eyebrow">For the big ideas</p><h3>Building a business of your own?</h3><p>Let's talk through the support that could help you take the next step.</p></div><Link className="button button-light" to="/contact">Explore business finance <span aria-hidden="true">↗</span></Link><div className="banner-orbit" /></div>
      </section>

      <section className="journey-section"><div className="page journey-inner"><div className="journey-copy"><p className="eyebrow">Simple from the start</p><h2>From “what if”<br />to “what’s next”.</h2><p>Getting started should feel clear. We’ll help you understand the process, the details, and the choices along the way.</p><Link className="button button-primary" to="/how-it-works">The Krotra way <span aria-hidden="true">→</span></Link><div className="journey-doodle" aria-hidden="true">✳</div></div><div className="journey-steps">{steps.map(([number, title, copy]) => <article className="journey-step" key={number}><span className="step-number">{number}</span><div><h3>{title}</h3><p>{copy}</p></div><span className="step-check" aria-hidden="true">✓</span></article>)}</div></div></section>

      <section className="closing-cta page"><div className="closing-star" aria-hidden="true">✳</div><p className="eyebrow">Your next move starts here</p><h2>Let’s make a little<br />more possible.</h2><p>Tell us what you’re working towards. We’ll help you find the right place to start.</p><Link className="button button-light" to="/contact">Talk to Krotra <span aria-hidden="true">↗</span></Link><span className="closing-orbit orbit-left" /><span className="closing-orbit orbit-right" /></section>
    </main>
  );
}
