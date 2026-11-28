import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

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
  const monthlyPrincipal = useMemo(() => Math.round(amount / (years * 12)), [amount, years]);

  return (
    <main className="home-page">
      <section className="hero page">
        <div className="hero-content">
          <p className="eyebrow"><span className="eyebrow-dot" /> A little more room to move</p>
          <h1>Good things happen when <em>you can move forward.</em></h1>
          <p className="hero-copy">Straightforward support for life’s next big thing. Explore your options with Krotra and find a path that feels right for you.</p>
          <div className="actions">
            <Link className="button button-primary" to="/contact">Talk to our team <span aria-hidden="true">↗</span></Link>
            <Link className="text-link" to="/how-it-works">See how it works <span aria-hidden="true">→</span></Link>
          </div>
          <div className="hero-reassurance"><span className="checkmark">✓</span> A real conversation, at your pace</div>
        </div>

        <div className="hero-art" aria-label="Illustration of a person planning their next move" role="img">
          <div className="art-sun" />
          <div className="art-stem stem-one" /><div className="art-stem stem-two" />
          <div className="art-card art-card-top"><span className="art-card-label">A fresh start</span><span className="art-spark">✳</span></div>
          <div className="art-window"><div className="window-sky"><span className="window-cloud" /><span className="window-cloud cloud-two" /></div><div className="window-hill" /><div className="window-floor" /></div>
          <div className="art-plant"><i /><i /><i /><b /></div>
          <div className="art-person"><div className="person-head" /><div className="person-body" /><div className="person-arm" /><div className="person-leg leg-one" /><div className="person-leg leg-two" /></div>
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-caption"><span className="caption-spark">✳</span><span>Here’s to your<br /><strong>next chapter.</strong></span></div>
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
