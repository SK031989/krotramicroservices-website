import { Link } from 'react-router-dom';
import coupleImage from '../../assets/hero/wedding-loan-photo.webp';
import '../../styles/how-reference-page.css';

const steps = [
  ['01', 'Enquiry', 'Share your basic details and loan requirement with us.', 'bi-chat-square-text'],
  ['02', 'Document Submission', 'Submit the required documents for a quick review.', 'bi-file-earmark-arrow-up'],
  ['03', 'Verification', 'Our team verifies your details and documents securely.', 'bi-shield-check'],
  ['04', 'Loan Decision', 'Get the loan decision and next steps with clear terms.', 'bi-cash-coin'],
];

const advantages = [
  ['bi-lightning-charge', 'Quick & Hassle-Free', 'A smooth and guided journey.'],
  ['bi-shield-check', 'Transparent & Secure', 'Your information is safe with us.'],
  ['bi-people', 'Support at Every Step', 'Our team is always ready to help.'],
  ['bi-coin', 'Flexible Solutions', 'Loan options for different needs.'],
];

export default function HowItWorksPage() {
  return (
    <main className="how-reference">
      <section className="how-reference-hero responsive-banner-hero" aria-labelledby="how-reference-title">
        <div className="how-reference-container how-reference-hero-inner">
          <div className="how-reference-hero-copy">
            <span className="how-reference-pill">How It Works</span>
            <h1 id="how-reference-title">A Simple &amp; Transparent<br /><span>Loan Process</span></h1>
            <p>Get financial support in a few easy steps with a clear, quick and hassle-free process.</p>
            <Link className="how-reference-button how-reference-button-light" to="/contact">Loan Enquiry <i className="bi bi-arrow-right" /></Link>
            <div className="how-reference-hero-points"><span><i className="bi bi-check-circle-fill" /> Simple Steps</span><span><i className="bi bi-check-circle-fill" /> Transparent Process</span><span><i className="bi bi-check-circle-fill" /> Quick Response</span></div>
          </div>
          <div className="how-reference-hero-image"><img decoding="async" src={coupleImage} alt="Couple reviewing their financial plans" /></div>
        </div>
      </section>

      <section className="how-reference-process" aria-labelledby="how-reference-process-title">
        <div className="how-reference-container">
          <div className="how-reference-heading"><p>Our Process</p><h2 id="how-reference-process-title">How It <span>Works</span></h2><small>Apply, submit, verify and get a decision — it’s that simple.</small></div>
          <div className="how-reference-steps">{steps.map(([number, title, copy, icon], index) => <article className="how-reference-step" key={number}><span className="how-reference-number">{number}</span><span className="how-reference-step-icon"><i className={`bi ${icon}`} /></span><h3>{title}</h3><p>{copy}</p>{index < steps.length - 1 && <b className="how-reference-arrow"><i className="bi bi-arrow-right" /></b>}</article>)}</div>
        </div>
      </section>

      <section className="how-reference-banner how-reference-container"><div className="how-reference-banner-icon"><i className="bi bi-clipboard2-check" /></div><div><h2>From Enquiry to Decision,<br /><span>We Keep It Simple</span></h2><p>A transparent and guided process to help you get the financial support you need.</p></div><Link className="how-reference-button how-reference-button-lime" to="/contact">Loan Enquiry <i className="bi bi-arrow-right" /></Link></section>

      <section className="how-reference-advantages" aria-labelledby="how-reference-advantages-title"><div className="how-reference-container"><div className="how-reference-heading"><p>Why It’s Better</p><h2 id="how-reference-advantages-title">The Krotra <span>Advantage</span></h2><small>A customer-friendly process designed for your convenience.</small></div><div className="how-reference-advantage-grid">{advantages.map(([icon, title, copy]) => <article key={title}><span><i className={`bi ${icon}`} /></span><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>
    </main>
  );
}
